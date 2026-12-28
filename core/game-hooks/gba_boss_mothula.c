/* @layer core-game-hooks @kind native */
#include "gba_boss.h"

#include "src/variables.h"
#include "src/features.h"
#include "src/misc.h"
#include "src/sprite.h"
#include "src/sprite_main.h"

/**
 * The winged boss of arena 0xAD, as the cartridge runs it (routine 0x080FE1FC).
 *
 * Its differences from the engine's routine: four times the health, the hardest touch damage,
 * a circling flight during which two copies appear and the three then trade places, a charge
 * at the player whenever it is near the top wall, a longer pause before its beams, and two
 * beams that steer at the player instead of three that fly straight.
 */

enum {
  kTypeSelf = 0x88,
  kTypeBeam = 0x89,
  kStateRise = 1,
  kStateFly = 2,
  kStateBeams = 3,
  kStateCircle = 4,
  kStateCopy = 5,
  kBossFlag = 2,
  kCircleTime = 0xff,
  kCopyTimeFirst = 0xb0,
  kCopyTimeSecond = 0x50,
  kCircleEndTime = 0x10,
  kCircleCenterX = 0x70,
  kCircleCenterY = 0x90,
  kCircleFarLimit = 0x28,
  kBeamsPause = 0x6f,
  kBeamsFireTime = 0x50,
  kTopWallY = 0x48,
  kChargeCount = 7,
  kTouchDamageClass = 7,
  kUntouchableTime = 0x10,
  kBeamSteerSpeed = 0x10,
};

static void EnterCircle(int k) {
  sprite_ai_state[k] = kStateCircle;
  sprite_delay_main[k] = kCircleTime;
}

static void EnterFly(int k) {
  sprite_G[k] = 128;
  sprite_ai_state[k] = kStateFly;
  sprite_ignore_projectile[k] = 0;
  sprite_delay_main[k] = 64;
}

/** The cartridge counts by type alone, so a slot whose copy died still counts until it is reused. */
static int CountSelfSlots(void) {
  int count = 0;
  for (int j = 0; j < 16; j++)
    count += sprite_type[j] == kTypeSelf;
  return count;
}

static void SpawnCopy(int k) {
  SpriteSpawnInfo info;
  int j = Sprite_SpawnDynamically(k, kTypeSelf, &info);
  if (j < 0)
    return;
  Sprite_SetSpawnedCoordinates(j, &info);
  sprite_ai_state[j] = kStateCopy;
  sprite_flags[j] &= ~kBossFlag;
  sprite_bump_damage[j] = (sprite_bump_damage[j] & 0xf0) | kTouchDamageClass;
  sprite_health[j] = 1;
  sprite_delay_main[j] = sprite_delay_main[k];
  sprite_delay_aux3[j] = kUntouchableTime;
  sprite_flags4[j] |= 0x40;
}

static void SwapPlaces(int a, int b) {
  uint8 t;
  t = sprite_x_lo[a], sprite_x_lo[a] = sprite_x_lo[b], sprite_x_lo[b] = t;
  t = sprite_x_hi[a], sprite_x_hi[a] = sprite_x_hi[b], sprite_x_hi[b] = t;
  t = sprite_y_lo[a], sprite_y_lo[a] = sprite_y_lo[b], sprite_y_lo[b] = t;
  t = sprite_y_hi[a], sprite_y_hi[a] = sprite_y_hi[b], sprite_y_hi[b] = t;
  t = sprite_z[a], sprite_z[a] = sprite_z[b], sprite_z[b] = t;
}

/** The boss takes the place of one of the three at random, itself included. */
static void TradePlaces(int k) {
  int pick = GetRandomNumber() % 3;
  int seen = 0;
  for (int j = 0; j < 16; j++) {
    if (sprite_type[j] != kTypeSelf)
      continue;
    if (seen++ == pick)
      SwapPlaces(j, k);
  }
}

static uint8 CircleSpeed(uint8 time_left) {
  if (time_left < 0x20)
    return 0x60;
  if (time_left < 0x40)
    return 0x50;
  return time_left < 0x80 ? 0x40 : 0x30;
}

/** Fly around the room's centre, faster as the time runs out, pulled inward when far from it. */
static void CircleMove(int k) {
  uint16 x = sprite_x_hi[k] << 8 | kCircleCenterX;
  uint16 y = sprite_y_hi[k] << 8 | kCircleCenterY;
  ProjectSpeedRet pt = Sprite_ProjectSpeedTowardsLocation(k, x, y, CircleSpeed(sprite_delay_main[k]));
  sprite_x_vel[k] = -pt.y;
  sprite_y_vel[k] = pt.x;
  if ((uint8)(pt.xdiff + kCircleFarLimit) >= kCircleFarLimit * 2 || (uint8)(pt.ydiff + kCircleFarLimit) >= kCircleFarLimit * 2) {
    sprite_y_vel[k] += (int8)pt.y / 2;
    sprite_x_vel[k] += (int8)pt.x / 2;
  }
  Sprite_MoveXY(k);
}

static void Circle(int k) {
  sprite_delay_aux3[k] = kUntouchableTime;
  CircleMove(k);
  uint8 t = sprite_delay_main[k];
  if (t == kCopyTimeFirst || t == kCopyTimeSecond) {
    SpawnCopy(k);
  } else if (t == kCircleEndTime) {
    EnterFly(k);
    sprite_x_vel[k] = 0;
    sprite_y_vel[k] = 0;
    TradePlaces(k);
  }
  Mothula_FlapWings(k);
}

static void Copy(int k) {
  sprite_delay_aux3[k] = kUntouchableTime;
  if (!sprite_delay_main[k])
    EnterFly(k);
  Mothula_FlapWings(k);
}

static void Rise(int k) {
  sprite_z_vel[k] = 8;
  Sprite_MoveZ(k);
  sprite_z_vel[k] = 0;
  if (sprite_z[k] >= 24)
    EnterCircle(k);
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
    sprite_ai_state[k] = kStateBeams;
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
    case 0:
      if (!sprite_delay_main[k])
        sprite_ai_state[k] = kStateRise;
      break;
    case kStateRise:
      Rise(k);
      break;
    case kStateFly:
      Fly(k);
      break;
    case kStateBeams:
      Beams(k);
      break;
    case kStateCircle:
      Circle(k);
      break;
    case kStateCopy:
      Copy(k);
      break;
  }
}

static void Main(int k) {
  Mothula_Draw(k);
  if (sprite_state[k] == 11)
    sprite_ai_state[k] = 0;
  if (Sprite_ReturnIfInactive(k))
    return;
  sprite_flags3[k] = sprite_delay_aux3[k] ? 64 : 0;
  if ((sprite_F[k] & 127) == 6) {
    sprite_F[k] = 0;
    sprite_delay_aux3[k] = 32;
    sprite_ai_state[k] = kStateFly;
    sprite_delay_main[k] = 0;
    sprite_G[k] = 64;
  }
  if (Sprite_ReturnIfRecoiling(k))
    return;
  uint8 state = sprite_ai_state[k];
  if ((sprite_flags[k] & kBossFlag) && (state == kStateFly || state == kStateBeams) && CountSelfSlots() == 1)
    EnterCircle(k);
  RunState(k);
}

void GbaBoss_MothulaPrep(int k) {
  sprite_health[k] <<= 2;
  sprite_bump_damage[k] = (sprite_bump_damage[k] & 0xf0) | kTouchDamageClass;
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
