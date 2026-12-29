/* @layer core-game-hooks @kind native */
#include "gba_boss.h"
#include "gba_boss_mothula_internal.h"

#include "src/variables.h"
#include "src/misc.h"
#include "src/sprite.h"
#include "src/sprite_main.h"

/**
 * The circling flight of the winged boss in arena 0xAD (routines 0x080FE638, 0x080FE95C,
 * 0x080FE864 and 0x080FE7D0).
 *
 * It circles the room's centre, faster and faster. Two copies appear on the way, and at the end
 * the three trade places. Nothing can hurt any of them until then.
 */

enum {
  kTypeSelf = 0x88,
  kCircleTime = 0xff,
  kCopyTimeFirst = 0xb0,
  kCopyTimeSecond = 0x50,
  kCircleEndTime = 0x10,
  kCircleCenterX = 0x70,
  kCircleCenterY = 0x90,
  kCircleFarLimit = 0x28,
  kUntouchableTime = 0x10,
};

void GbaMothula_EnterCircle(int k) {
  sprite_ai_state[k] = kMothula_Circle;
  sprite_delay_main[k] = kCircleTime;
}

static void EnterFly(int k) {
  sprite_G[k] = 128;
  sprite_ai_state[k] = kMothula_Fly;
  sprite_ignore_projectile[k] = 0;
  sprite_delay_main[k] = 64;
}

/** The cartridge counts by type alone, so a slot whose copy died still counts until it is reused. */
int GbaMothula_CountSlots(void) {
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
  sprite_ai_state[j] = kMothula_Copy;
  sprite_flags[j] &= ~kMothulaBossFlag;
  sprite_bump_damage[j] = (sprite_bump_damage[j] & 0xf0) | kMothulaTouchDamageClass;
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

void GbaMothula_Circle(int k) {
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

void GbaMothula_Copy(int k) {
  sprite_delay_aux3[k] = kUntouchableTime;
  if (!sprite_delay_main[k])
    EnterFly(k);
  Mothula_FlapWings(k);
}
