/* @layer core-game-hooks @kind native */
#include "gba_boss.h"
#include "gba_boss_mothula_internal.h"

#include "src/variables.h"
#include "src/features.h"
#include "src/misc.h"
#include "src/sprite.h"
#include "src/sprite_main.h"

/**
 * The winged boss of arena 0xAD, as the cartridge runs it (routine 0x080FE1FC).
 *
 * Its differences from the engine's routine: four times the health, the hardest touch damage,
 * a circling flight during which two copies appear and the three then trade places
 * (gba_boss_mothula_circle.c), a charge at the player whenever it is near the top wall, a longer
 * pause before its beams, and two beams that steer at the player instead of three that fly
 * straight.
 */

enum {
  kTypeBeam = 0x89,
  kBeamsPause = 0x6f,
  kBeamsFireTime = 0x50,
  kTopWallY = 0x48,
  kChargeCount = 7,
  kBeamSteerSpeed = 0x10,
};

static void Rise(int k) {
  sprite_z_vel[k] = 8;
  Sprite_MoveZ(k);
  sprite_z_vel[k] = 0;
  if (sprite_z[k] >= 24)
    GbaMothula_EnterCircle(k);
  Mothula_FlapWings(k);
}

static void PickFlight(int k) {
  static const int8 kXYvel[10] = {-16, -12, 0, 12, 16, 12, 0, -12, -16, -12};
  sprite_C[k]++;
  if (sprite_y_lo[k] < kTopWallY)
    sprite_C[k] = kChargeCount;
  if (sprite_C[k] == kChargeCount) {
    sprite_C[k] = 0;
    Sprite_ApplySpeedTowardsLink(k, 32);
    sprite_delay_main[k] = 128;
    return;
  }
  int j = GetRandomNumber() & 7;
  sprite_x_vel[k] = kXYvel[j + 2];
  sprite_y_vel[k] = kXYvel[j];
  sprite_delay_main[k] = (GetRandomNumber() & 31) + 64;
}

static void Fly(int k) {
  if (!sprite_G[k]) {
    sprite_delay_main[k] = kBeamsPause;
    sprite_ai_state[k] = kMothula_Beams;
    return;
  }
  sprite_G[k]--;
  Mothula_FlapWings(k);
  int j = sprite_A[k] & 1;
  sprite_z_vel[k] += j ? -1 : 1;
  if (sprite_z_vel[k] == (uint8)(j ? -16 : 16))
    sprite_A[k]++;
  if (!sprite_delay_main[k])
    PickFlight(k);
  if (!sprite_wallcoll[k])
    Sprite_MoveXY(k);
  Sprite_MoveZ(k);
  if (Sprite_CheckTileCollision(k))
    sprite_delay_main[k] = 0;
  Sprite_CheckDamageToAndFromLink(k);
  sprite_subtype2[k] += 2;
}

static void SpawnBeams(int k) {
  static const int8 kXvel[3] = {-16, 0, 16};
  static const int8 kYvel[3] = {24, 32, 24};
  SpriteSfx_QueueSfx3WithPan(k, 0x36);
  for (int i = 2; i >= 0; i -= 2) {
    SpriteSpawnInfo info;
    int j = Sprite_SpawnDynamically(k, kTypeBeam, &info);
    if (j < 0)
      continue;
    Sprite_SetSpawnedCoordinates(j, &info);
    sprite_y_lo[j] = info.r2_y - info.r4_z + 3;
    sprite_delay_main[j] = 16;
    sprite_ignore_projectile[j] = 16;
    sprite_x_lo[j] = info.r0_x + kXvel[i];
    sprite_x_vel[j] = kXvel[i];
    sprite_y_vel[j] = kYvel[i];
    sprite_z[j] = 0;
  }
  tmp_counter = 0xff;
}

static void Beams(int k) {
  Sprite_CheckDamageToAndFromLink(k);
  if (!sprite_delay_main[k]) {
    sprite_ai_state[k]--;
    sprite_G[k] = (GetRandomNumber() & 31) | 64;
    return;
  }
  if (sprite_delay_main[k] == kBeamsFireTime)
    SpawnBeams(k);
  Mothula_FlapWings(k);
}

static void RunState(int k) {
  switch (sprite_ai_state[k]) {
    case kMothula_Rest:
      if (!sprite_delay_main[k])
        sprite_ai_state[k] = kMothula_Rise;
      break;
    case kMothula_Rise:
      Rise(k);
      break;
    case kMothula_Fly:
      Fly(k);
      break;
    case kMothula_Beams:
      Beams(k);
      break;
    case kMothula_Circle:
      GbaMothula_Circle(k);
      break;
    case kMothula_Copy:
      GbaMothula_Copy(k);
      break;
  }
}

static void Main(int k) {
  Mothula_Draw(k);
  if (sprite_state[k] == 11)
    sprite_ai_state[k] = kMothula_Rest;
  if (Sprite_ReturnIfInactive(k))
    return;
  sprite_flags3[k] = sprite_delay_aux3[k] ? 64 : 0;
  if ((sprite_F[k] & 127) == 6) {
    sprite_F[k] = 0;
    sprite_delay_aux3[k] = 32;
    sprite_ai_state[k] = kMothula_Fly;
    sprite_delay_main[k] = 0;
    sprite_G[k] = 64;
  }
  if (Sprite_ReturnIfRecoiling(k))
    return;
  uint8 state = sprite_ai_state[k];
  if ((sprite_flags[k] & kMothulaBossFlag) && (state == kMothula_Fly || state == kMothula_Beams) && GbaMothula_CountSlots() == 1)
    GbaMothula_EnterCircle(k);
  RunState(k);
}

void GbaBoss_MothulaPrep(int k) {
  sprite_health[k] <<= 2;
  sprite_bump_damage[k] = (sprite_bump_damage[k] & 0xf0) | kMothulaTouchDamageClass;
}

void GbaBoss_Mothula(int k) {
  if (enhanced_features1 & kFeatures1_MothulaTakesL4AndSpinDamage) {
    enemy_damage_data[0x884] = 1;
    enemy_damage_data[0x885] = 1;
  }
  Main(k);
  if (Sprite_ReturnIfInactive(k))
    return;
  Mothula_HandleSpikes(k);
}

/** The beam steers at the player for its first frames and leaves no trail. */
void GbaBoss_MothulaBeam(int k) {
  SpriteDraw_SingleLarge(k);
  if (Sprite_ReturnIfInactive(k))
    return;
  Sprite_CheckDamageToLink(k);
  if (!(frame_counter & 1))
    sprite_oam_flags[k] ^= 0x80;
  if (sprite_delay_main[k]) {
    ProjectSpeedRet pt = Sprite_ProjectSpeedTowardsLink(k, (k & 7) + kBeamSteerSpeed);
    sprite_x_vel[k] = pt.x;
    sprite_y_vel[k] = pt.y;
  }
  Sprite_MoveXY(k);
  if (!sprite_delay_main[k] && Sprite_CheckTileCollision(k))
    sprite_state[k] = 0;
}
