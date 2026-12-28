/* @layer core-game-hooks @kind native */
#include "gba_ending_internal.h"

#include "src/misc.h"
#include "src/sprite_main.h"

/**
 * The three sprites with a routine of their own in the cartridge's ending: the bomb throwers of
 * the pyramid, the guards that breathe fire down the screen and the monkey that throws money.
 */

enum {
  kType_Bomb = 0x4a,
  kType_GreenRupee = 0xd9,
  kNoHit = 0x80,
  kAloneSlot = 4,
  kHoldTime = 0x40,
  kThrowAt = 0x20,
  kRestTime = 2,
  kSfx_Catch = 0xd,
  kSfx_Toss = 0xb,
  kSfx3_Rupee = 0xa,
  kBombFlag = 4,
  kRedBomb = 2,  // The cartridge names colour row 4, its red one; here that is row 1.
  kKikiThrows = 4,
  kMirrorShield = 3,
};

// The cartridge's 0x080EB9F0: a thrower waits until a bomb is in its reach and takes it.
static bool CatchBomb(int k) {
  for (int j = 15; j >= 0; j--) {
    if (j == k || !sprite_state[j] || sprite_type[j] != kType_Bomb)
      continue;
    if ((uint16)(cur_sprite_x - Sprite_GetX(j) + 0xc) >= 0x20 || (uint16)(cur_sprite_y - (Sprite_GetY(j) - sprite_z[j]) + 0xc) >= 0x20)
      continue;
    sprite_state[j] = 0;
    return true;
  }
  return false;
}

// The one on top of the pyramid throws a red bomb straight up and catches it again.
static void ThrowBomb(int k) {
  static const int8 kX[4] = {8, -8, -13, 0};
  static const int8 kY[4] = {-11, -11, -16, -16};
  static const int8 kXvel[4] = {24, -24, 0, 0};
  static const int8 kYvel[4] = {0, 0, 24, -24};
  SpriteSpawnInfo info;
  int j = Sprite_SpawnDynamically(k, kType_Bomb, &info);
  if (j < 0) {
    sprite_delay_main[k]++;
    return;
  }
  int i = sprite_D[k];
  bool alone = k == kAloneSlot;
  Sprite_TransmuteToBomb(j);
  Sprite_SetX(j, cur_sprite_x + kX[i]);
  Sprite_SetY(j, cur_sprite_y + kY[i]);
  sprite_x_vel[j] = alone ? 0 : kXvel[i];
  sprite_y_vel[j] = alone ? 0 : kYvel[i];
  sprite_z_vel[j] = alone ? 0x40 : 0x28;
  sprite_delay_aux1[j] = 0xff;
  sprite_defl_bits[j] |= kNoHit;
  sprite_oam_flags[j] = alone ? kRedBomb : kBombFlag;
}

static void HoldAndThrow(int k) {
  static const uint8 kGfx[8] = {11, 10, 8, 9, 7, 5, 1, 3};
  if (!sprite_delay_main[k]) {
    sprite_ai_state[k] = 0;
    sprite_delay_main[k] = kRestTime;
  } else if (sprite_delay_main[k] == kThrowAt) {
    ThrowBomb(k);
  } else {
    sprite_graphics[k] = kGfx[sprite_D[k] + (sprite_delay_main[k] < kThrowAt ? 4 : 0)];
  }
}

void GbaEndingActor_Hinox(int k) {
  static const uint8 kGfx[4] = {6, 4, 0, 2};
  OamEnt *held = GetOamCurPtr();
  bool holds = sprite_graphics[k] >= 8;
  Hinox_Draw(k);
  if (holds && k == kAloneSlot)
    held->flags = held->flags & ~0xe | kRedBomb;
  if (Sprite_ReturnIfInactive(k) || Sprite_ReturnIfRecoiling(k))
    return;
  if (sprite_ai_state[k]) {
    HoldAndThrow(k);
    return;
  }
  sprite_graphics[k] = kGfx[sprite_D[k]] + (sprite_subtype2[k] & 1);
  if (CatchBomb(k)) {
    sprite_ai_state[k]++;
    sprite_delay_main[k] = kHoldTime;
    SpriteSfx_QueueSfx2WithPan(k, kSfx_Catch);
  }
}

// The cartridge's 0x080FA1D8: they face down, step in place and breathe fire in turn.
void GbaEndingActor_Lynel(int k) {
  static const uint8 kGfx[8] = {3, 0, 6, 9, 4, 1, 7, 10};
  Lynel_Draw(k);
  if (Sprite_ReturnIfInactive(k) || Sprite_ReturnIfRecoiling(k))
    return;
  sprite_D[k] = 2;
  if (frame_counter & 1)
    sprite_subtype2[k]++;
  if (!(k * 8 + frame_counter & 0x7f)) {
    sprite_delay_main[k] = 0x10;
    int j = Sprite_SpawnFirePhlegm(k);
    if (j >= 0 && link_shield_type != kMirrorShield)
      sprite_flags5[j] = 0;
  }
  sprite_graphics[k] = kGfx[sprite_subtype2[k] & 4 | sprite_D[k]];
}

static void ThrowRupee(int k) {
  SpriteSpawnInfo info;
  int j = Sprite_SpawnDynamically(k, kType_GreenRupee, &info);
  if (j < 0)
    return;
  Sprite_SetX(j, cur_sprite_x + 0x10);
  Sprite_SetY(j, cur_sprite_y - 8);
  sprite_x_vel[j] = -8;
  sprite_z_vel[j] = 0x28;
  sprite_stunned[j] = 0xff;
  sprite_delay_aux3[j] = 0xff;  // It flies over the edge of the roof, which would turn it back.
  sprite_flags3[j] &= ~0x10;
  sprite_oam_flags[j] |= 0x30;
}

// The cartridge's 0x080FADB8: a stream of money that is gone when it lands.
void GbaEndingActor_Kiki(int k) {
  if (sprite_subtype2[k] != kKikiThrows) {
    SpriteActive_Main(k);
    return;
  }
  sprite_D[k] = 1;
  sprite_graphics[k] = frame_counter >> 3 & 1;
  sprite_oam_flags[k] |= 0x30;
  Kiki_Draw(k);
  if (Sprite_ReturnIfInactive(k))
    return;
  if (!sprite_delay_main[k]) {
    ThrowRupee(k);
    sprite_delay_main[k] = 0x10;
    SpriteSfx_QueueSfx2WithPan(k, kSfx_Toss);
  }
  for (int j = 15; j >= 0; j--) {
    if (sprite_type[j] != kType_GreenRupee || !sign8(sprite_z_vel[j]) || sprite_z[j] >= 2)
      continue;
    sprite_type[j] = sprite_state[j] = 0;
    SpriteSfx_QueueSfx3WithPan(k, kSfx3_Rupee);
  }
}
