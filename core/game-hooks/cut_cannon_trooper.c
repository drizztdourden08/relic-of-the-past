/* @layer core-game-hooks @kind native */
// Cut content: the Cannon Trooper (sprite 0x6B). The cartridge keeps his whole routine in bank 05
// (0x05ABEC to 0x05AF70) beside the cannonball he shares his number with, and his pictures on
// sprite sheet 70, but no room ever places him and the port dropped the soldier half. This is that
// routine, read from the cartridge: he turns to face Link, aims, fires a cannonball, is pushed back
// by the shot, rests, and steps forward again.
//
// Two things differ from the cut code, both needed for a soldier that can be fought. He recoils from
// a hit like every other soldier: the cut code never ran the recoil step, so a hit left him flashing
// for good. And his body meets the walls a soldier meets: his shared number carries the collision of
// a flying shot, which ignores the trim along a wall and let a hit push him 12 pixels into it. The
// ball is spawned with that collision as before.
//
// He stands in for one soldier at five posts of Agahnim's Tower (rooms 0xE0, 0xD0 and 0xB0, which
// already load sheet 70), each on an open floor 176 by 160 pixels wide. The swap happens when the
// room's sprites load, so the room's own death flags, kill counts and prizes treat him as the
// soldier he replaced.
//
// Randomizer sessions, local, Archipelago or Archipelia, get him too. No post holds a key, every
// weapon that hurts the soldier he replaces hurts him at least as much, and he counts toward the
// same clear checks, so a seed's logic holds unchanged. A list entry of another type is left alone,
// so a seed that moves enemies keeps its own.
#include "game_hooks_internal.h"
#include "cut_content.h"
#include "src/sprite.h"
#include "src/sprite_main.h"
#include "gba_alttp.h"

enum {
  kTrooperType = 0x6b,
  kStateCount = 5,
  kPicturesPerFrame = 5,
  kAimFrames = 0x60,
  kRaiseCannonBelow = 0x30,
  kTurnFrames = 0x0c,
  kKickFrames = 4,
  kRestFrames = 0x20,
  kStepFrames = 0x10,
  kIdleFrames = 0x80,
  kFireSound = 7,
  kCannonCharFirst = 0x24,
  kCannonCharCount = 5,
  kCannonPaletteKeep = 0xf1,
  kCannonPalette = 0x06,
  kShotCollision = 0x08,
  kBallFuse = 0x20
};

typedef struct TrooperPost {
  uint16 room;
  uint8 slot;
  uint8 soldier;
} TrooperPost;

static const TrooperPost kPosts[] = {
  {0xe0, 3, 0x44}, {0xd0, 3, 0x44}, {0xd0, 10, 0x44}, {0xb0, 4, 0x48}, {0xb0, 11, 0x44}};

static const uint8 kTurnPicture[4] = {3, 2, 0, 1};
static const uint8 kFirstFrame[4] = {9, 3, 0, 6};
static const int8 kKickXvel[4] = {-32, 32, 0, 0};
static const int8 kKickYvel[4] = {0, 0, -32, 32};
static const int8 kStepXvel[4] = {8, -8, 0, 0};
static const int8 kStepYvel[4] = {0, 0, 8, -8};
static const int8 kBallX[4] = {16, -16, 0, 0};
static const int8 kBallY[4] = {0, 0, 8, -16};
static const int8 kBallXvel[4] = {24, -24, 0, 0};
static const int8 kBallYvel[4] = {0, 0, 24, -24};

static const int8 kDrawX[60] = {
  -4, 4, 0, 0, 0, -4, 4, 0, 0, 0, -4, 4, 0, 0, 12,
  4, 4, -8, -8, -8, 4, 4, -8, -8, -8, 4, 4, -8, 9, 9,
  0, -4, 4, 0, 0, 0, -4, 4, 0, 0, 0, -4, 4, 0, -5,
  -4, -4, 8, 8, 8, -4, -4, 8, 8, 8, -4, -4, 8, -1, -1};
static const int8 kDrawY[60] = {
  0, 0, -9, 7, 7, 0, 0, -9, 7, 7, 0, 0, -9, 7, -3,
  0, -9, 0, 0, 0, 0, -9, 0, 0, 0, 0, -9, 0, 0, 0,
  -12, 0, 0, -9, -9, -12, 0, 0, -9, -9, -12, 0, 0, -9, -3,
  0, -9, 0, 0, 0, 0, -9, 0, 0, 0, 0, -9, 0, 0, 0};
static const uint8 kDrawChar[60] = {
  0x46, 0x46, 0x00, 0x24, 0x24, 0x48, 0x49, 0x00, 0x24, 0x24, 0x46, 0x06, 0x00, 0x24, 0x2f,
  0x4e, 0x02, 0x26, 0x26, 0x26, 0x60, 0x02, 0x26, 0x26, 0x26, 0x08, 0x02, 0x26, 0x2f, 0x2f,
  0x28, 0x64, 0x64, 0x04, 0x04, 0x28, 0x66, 0x67, 0x04, 0x04, 0x28, 0x0a, 0x64, 0x04, 0x2f,
  0x4e, 0x02, 0x26, 0x26, 0x26, 0x60, 0x02, 0x26, 0x26, 0x26, 0x08, 0x02, 0x26, 0x2f, 0x2f};
static const uint8 kDrawFlags[60] = {
  0x00, 0x40, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 0, 0x40, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0x40, 0, 0x40,
  0x40, 0x40, 0x40, 0x40, 0x40, 0x40, 0x40, 0x40, 0x40, 0x40, 0x40, 0x40, 0x40, 0x40, 0x40};
static const uint8 kDrawBig[60] = {
  2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 0,
  2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0,
  2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 0,
  2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0};

static bool PostsManned(void) {
  return (enhanced_features4 & kCutContent_CannonTroopers) != 0 && !GbaAlttp_IsBakedRoomActive();
}

static void Draw(int k) {
  PrepOamCoordsRet info;
  if (Sprite_PrepOamCoordOrDoubleRet(k, &info))
    return;
  int first = (kFirstFrame[sprite_D[k] & 3] + sprite_A[k]) * kPicturesPerFrame;
  OamEnt *oam = GetOamCurPtr();
  for (int i = kPicturesPerFrame - 1; i >= 0; i--, oam++) {
    int j = first + i;
    uint8 flags = kDrawFlags[j] | info.flags;
    if ((uint8)(kDrawChar[j] - kCannonCharFirst) < kCannonCharCount)
      flags = (flags & kCannonPaletteKeep) | kCannonPalette;
    SetOamHelper0(oam, info.x + kDrawX[j], info.y + kDrawY[j], kDrawChar[j], flags, kDrawBig[j]);
  }
}

static void Fire(int k) {
  SpriteSpawnInfo info;
  int j = Sprite_SpawnDynamically(k, kTrooperType, &info);
  if (j < 0)
    return;
  int facing = sprite_D[k] & 3;
  SpriteSfx_QueueSfx3WithPan(k, kFireSound);
  sprite_C[j] = 1;
  Sprite_SetX(j, info.r0_x + kBallX[facing]);
  Sprite_SetY(j, info.r2_y + kBallY[facing]);
  sprite_x_vel[j] = kBallXvel[facing];
  sprite_y_vel[j] = kBallYvel[facing];
  sprite_flags2[j] = (sprite_flags2[j] & 0xf0) | 1;
  sprite_flags3[j] |= 0x47;
  sprite_defl_bits[j] |= 0x44;
  sprite_delay_main[j] = kBallFuse;
}

static void Push(int k, const int8 *xvel, const int8 *yvel) {
  int facing = sprite_D[k] & 3;
  sprite_x_vel[k] = xvel[facing];
  sprite_y_vel[k] = yvel[facing];
  Sprite_MoveXY(k);
}

static void FaceLink(int k) {
  sprite_A[k] = 0;
  if (sprite_delay_main[k])
    return;
  sprite_ai_state[k]++;
  sprite_delay_main[k] = kAimFrames;
  uint8 before = sprite_D[k];
  sprite_D[k] = Sprite_DirectionToFaceLink(k, NULL);
  if (before != sprite_D[k] && !((before ^ sprite_D[k]) & 2))
    sprite_delay_aux1[k] = kTurnFrames;
}

static void Aim(int k) {
  uint8 left = sprite_delay_main[k];
  if (left) {
    sprite_A[k] = left < kRaiseCannonBelow ? 2 : 0;
    return;
  }
  sprite_ai_state[k]++;
  sprite_delay_main[k] = kKickFrames;
  Fire(k);
}

static void Kick(int k) {
  if (!sprite_delay_main[k]) {
    sprite_ai_state[k]++;
    sprite_delay_main[k] = kRestFrames;
  }
  Push(k, kKickXvel, kKickYvel);
}

static void Rest(int k) {
  if (sprite_delay_main[k])
    return;
  sprite_ai_state[k]++;
  sprite_delay_main[k] = kStepFrames;
}

static void StepBack(int k) {
  if (!sprite_delay_main[k]) {
    sprite_ai_state[k] = 0;
    sprite_delay_main[k] = kIdleFrames;
  }
  Push(k, kStepXvel, kStepYvel);
  sprite_A[k] = (frame_counter >> 2) & 1;
}

// The soldier half of sprite 0x6B. Ungated on purpose: he exists only where the gated swap below
// placed him, and a trooper already in the room has to finish his life when the option is turned
// off, or a room that waits for its enemies would never open. Call site: Sprite_6B_CannonTrooper.
void GameHook_CannonTrooper(int k) {
  static void (*const kStates[kStateCount])(int) = {FaceLink, Aim, Kick, Rest, StepBack};
  uint8 facing = sprite_D[k];
  if (sprite_delay_aux1[k])
    sprite_D[k] = kTurnPicture[facing & 3];
  Draw(k);
  sprite_D[k] = facing;
  if (Sprite_ReturnIfInactive(k))
    return;
  sprite_defl_bits[k] &= ~kShotCollision;
  if (Sprite_ReturnIfRecoiling(k))
    return;
  Sprite_CheckDamageToAndFromLink(k);
  if (sprite_ai_state[k] >= kStateCount)
    sprite_ai_state[k] = 0;
  kStates[sprite_ai_state[k]](k);
}

// The sprite a room's list entry loads as: the Cannon Trooper at one of his posts, else the enemy the
// seed puts there, else |type| itself.
// Call site: Dungeon_LoadSingleSprite.
uint8 GameHook_TowerPostSprite(int k, uint8 type) {
  if (!PostsManned())
    return EnemyPlaces_InRoom(k, type);
  for (size_t i = 0; i < countof(kPosts); i++)
    if (kPosts[i].room == dungeon_room_index2 && kPosts[i].slot == k && kPosts[i].soldier == type)
      return kTrooperType;
  return EnemyPlaces_InRoom(k, type);
}
