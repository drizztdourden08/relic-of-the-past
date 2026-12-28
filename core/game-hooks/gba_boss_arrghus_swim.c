/* @layer core-game-hooks @kind native */
#include "gba_boss.h"
#include "gba_boss_arrghus_internal.h"

#include "src/variables.h"
#include "src/misc.h"
#include "src/sprite.h"
#include "src/sprite_main.h"

/**
 * The water boss once its ring is gone (routines 0x0810C13C, 0x0810C374 and 0x0810C428).
 *
 * While it swims a water walker rises every 64 frames. Left unhit for 0xC0 frames it goes to
 * the top centre of the arena and charges at the player, leaving a water walker every 8 frames,
 * until it meets a wall.
 */

enum {
  kTypeWaterWalker = 0x9a,
  kWaterWalkerTopSlot = 8,
  kWaterWalkerTouchDamage = 5,
  kWaterWalkerPieces = 4,
  kEnemySheetPage = 1,
  kSheetSlotBits = 0xc0,
  kThirdSheetSlot = 0x80,
  kSwimTime = 0xc0,
  kTopCenterX = 0x7c,
  kTopCenterY = 0x30,
  kTopBoxSize = 0x20,
  kToTopSpeed = 0x30,
  kChargeWait = 0x20,
  kChargeAimTime = 0x10,
  kChargeSpeed = 0x40,
};

static void SpawnWaterWalker(int k) {
  SpriteSpawnInfo info;
  int j = Sprite_SpawnDynamicallyEx(k, kTypeWaterWalker, &info, kWaterWalkerTopSlot);
  if (j < 0)
    return;
  Sprite_SetSpawnedCoordinates(j, &info);
  SpritePrep_Kyameron(j);
  sprite_flags5[j] &= 0xf0;
  sprite_bump_damage[j] = kWaterWalkerTouchDamage;
}

/** This room keeps the water walker's sheet in the last of the four sheet slots, where the engine's
    drawing expects the third (second picture set of routine 0x0810AC70). */
void GbaAlttp_BossWaterWalkerPictures(int k) {
  if (GbaBoss_ArenaRoom() != kGbaBossRoomArrghus || sprite_pause[k])
    return;
  OamEnt *oam = GetOamCurPtr();
  for (int i = 0; i < kWaterWalkerPieces; i++) {
    if (oam[i].flags & kEnemySheetPage && (oam[i].charnum & kSheetSlotBits) == kThirdSheetSlot)
      oam[i].charnum |= kSheetSlotBits;
  }
}

void GbaArrghus_SwimSpeed(int k) {
  sprite_x_vel[k] = 32;
  sprite_y_vel[k] = 32;
  if (GetRandomNumber() & 1)
    sprite_x_vel[k] <<= 1;
  else
    sprite_y_vel[k] <<= 1;
}

static void SplashTrail(int k) {
  if (frame_counter & 7)
    return;
  SpriteSfx_QueueSfx2WithPan(k, 0x28);
  int j = GarnishAllocLimit(sign8(sprite_y_vel[k]) ? 29 : 14);
  if (j < 0)
    return;
  garnish_type[j] = 21;
  garnish_active = 21;
  garnish_x_lo[j] = sprite_x_lo[k];
  garnish_x_hi[j] = sprite_x_hi[k];
  garnish_y_lo[j] = sprite_y_lo[k] + 24;
  garnish_y_hi[j] = sprite_y_hi[k];
  garnish_countdown[j] = 15;
}

static void MoveAndTakeHits(int k) {
  Sprite_MoveXY(k);
  Sprite_CheckDamageFromLink(k);
  SplashTrail(k);
}

void GbaArrghus_Swim(int k) {
  if (sprite_delay_main[k] == 1) {
    sprite_delay_aux1[k] = kSwimTime;
    return;
  }
  if (sprite_delay_main[k])
    return;
  sprite_flags3[k] = 0;
  MoveAndTakeHits(k);
  if (!(frame_counter & 0x3f))
    SpawnWaterWalker(k);
  if (!sprite_delay_aux1[k])
    sprite_ai_state[k] = kArrghus_ToTop;
}

void GbaArrghus_GoToTop(int k) {
  uint16 x = sprite_x_hi[k] << 8 | kTopCenterX;
  uint16 y = sprite_y_hi[k] << 8 | kTopCenterY;
  ProjectSpeedRet pt = Sprite_ProjectSpeedTowardsLocation(k, x, y, kToTopSpeed);
  sprite_x_vel[k] = pt.x;
  sprite_y_vel[k] = pt.y;
  MoveAndTakeHits(k);
  if ((uint16)(Sprite_GetX(k) - x) < kTopBoxSize && (uint16)(Sprite_GetY(k) - y) < kTopBoxSize) {
    sprite_ai_state[k] = kArrghus_Charge;
    sprite_delay_main[k] = kChargeWait;
  }
}

void GbaArrghus_Charge(int k) {
  if (sprite_delay_main[k] == kChargeAimTime) {
    Sprite_ApplySpeedTowardsLink(k, kChargeSpeed);
    return;
  }
  if (sprite_delay_main[k])
    return;
  MoveAndTakeHits(k);
  if (!(frame_counter & 7))
    SpawnWaterWalker(k);
  if (sprite_wallcoll[k]) {
    sprite_ai_state[k] = kArrghus_Swim;
    sprite_delay_aux1[k] = kSwimTime;
    GbaArrghus_SwimSpeed(k);
  }
}
