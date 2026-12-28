/* @layer core-game-hooks @kind native */
#include "gba_boss.h"

#include "src/variables.h"
#include "src/misc.h"
#include "src/sprite.h"
#include "src/sprite_main.h"

/**
 * The water boss of arena 0xCD and its ring of small ones, as the cartridge runs them
 * (routines 0x0810BEB0 and 0x0810CAD0).
 *
 * The boss has four times the health and the hardest touch damage. Once its ring is gone it
 * jumps and comes down on the player after every hit, as in the base game, and it lands with
 * one axis at double speed. While it swims a water walker rises every 64 frames. Left unhit
 * for 0xC0 frames it goes to the top centre of the arena and charges at the player, leaving
 * a water walker every 8 frames, until it meets a wall.
 *
 * A small one has four times the health. Pulled out of the ring it may start to flash, and
 * while it flashes a sword hit shocks the player.
 */

enum {
  kTypeWaterWalker = 0x9a,
  kWaterWalkerTopSlot = 8,
  kWaterWalkerTouchDamage = 5,
  kWaterWalkerPieces = 4,
  kEnemySheetPage = 1,
  kSheetSlotBits = 0xc0,
  kThirdSheetSlot = 0x80,
  kStateJump = 3,
  kStateLand = 4,
  kStateSwim = 5,
  kStateToTop = 6,
  kStateCharge = 7,
  kSwimTime = 0xc0,
  kTopCenterX = 0x7c,
  kTopCenterY = 0x30,
  kTopBoxSize = 0x20,
  kToTopSpeed = 0x30,
  kChargeWait = 0x20,
  kChargeAimTime = 0x10,
  kChargeSpeed = 0x40,
  kTouchDamageClass = 7,
  kSmallLoose = 1,
  kSmallFlashing = 2,
  kSmallFlashTime = 0x80,
  kSmallPieces = 4,
  kSmallZapPicture = 2,
  kTypeBari = 0x23,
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

static void StartJump(int k) {
  sprite_ai_state[k] = kStateJump;
  SpriteSfx_QueueSfx3WithPan(k, 0x32);
  sprite_subtype2[k] = 0;
}

static void NextMove(int k) {
  if (!Sprite_CheckIfScreenIsClear()) {
    if (++overlord_x_lo[3] == 4) {
      overlord_x_lo[3] = 0;
      sprite_ai_state[k] = 2;
      sprite_delay_main[k] = 176;
      return;
    }
    sprite_delay_main[k] = (GetRandomNumber() & 63) + 48;
    ProjectSpeedRet pt = Sprite_ProjectSpeedTowardsLink(k, (sprite_delay_main[k] & 3) + 8);
    sprite_head_dir[k] = pt.x;
    sprite_D[k] = pt.y;
    return;
  }
  StartJump(k);
}

static void Drift(int k) {
  if (!sprite_delay_main[k]) {
    sprite_ai_state[k] = 1;
    sprite_delay_main[k] = 48;
  }
  Sprite_MoveXY(k);
  Sprite_ApproachTargetSpeed(k, sprite_head_dir[k], sprite_D[k]);
}

static void Slow(int k) {
  if (sprite_delay_main[k]) {
    Sprite_MoveXY(k);
    Sprite_ApproachTargetSpeed(k, 0, 0);
    return;
  }
  sprite_ai_state[k] = 0;
  NextMove(k);
}

static void SwellRing(int k) {
  uint8 t = sprite_delay_main[k];
  overlord_x_lo[4] = 8;
  if (t < 32) {
    if (sign8(--overlord_x_lo[2])) {
      overlord_x_lo[2] = 0;
      sprite_ai_state[k] = 1;
      sprite_delay_main[k] = 112;
    }
  } else if (t < 96) {
    overlord_x_lo[2]++;
  } else if (t == 96) {
    SpriteSfx_QueueSfx3WithPan(k, 0x26);
  } else if (!(t & 0xf)) {
    SpriteSfx_QueueSfx3WithPan(k, 0x6);
  }
}

static void Jump(int k) {
  sprite_z_vel[k] = 120;
  Sprite_MoveZ(k);
  if (sprite_z[k] < 224)
    return;
  sprite_delay_main[k] = 64;
  sprite_ai_state[k] = kStateLand;
  sprite_z_vel[k] = 0;
  sprite_x_lo[k] = link_x_coord;
  sprite_y_lo[k] = link_y_coord;
}

/** Both axes at 32, one of them doubled at random. */
static void SwimSpeed(int k) {
  sprite_x_vel[k] = 32;
  sprite_y_vel[k] = 32;
  if (GetRandomNumber() & 1)
    sprite_x_vel[k] <<= 1;
  else
    sprite_y_vel[k] <<= 1;
}

static void Land(int k) {
  if (sprite_delay_main[k] == 1)
    SpriteSfx_QueueSfx2WithPan(k, 0x20);
  if (sprite_delay_main[k])
    return;
  sprite_z_vel[k] = 144;
  uint8 old_z = sprite_z[k];
  Sprite_MoveZ(k);
  if (!sign8(old_z ^ sprite_z[k]) || !sign8(sprite_z[k]))
    return;
  sprite_z[k] = 0;
  Sprite_SpawnBigSplash(k);
  sprite_ai_state[k] = kStateSwim;
  sprite_delay_main[k] = 32;
  SpriteSfx_QueueSfx3WithPan(k, 0x3);
  SwimSpeed(k);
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

static void Swim(int k) {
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
    sprite_ai_state[k] = kStateToTop;
}

static void GoToTop(int k) {
  uint16 x = sprite_x_hi[k] << 8 | kTopCenterX;
  uint16 y = sprite_y_hi[k] << 8 | kTopCenterY;
  ProjectSpeedRet pt = Sprite_ProjectSpeedTowardsLocation(k, x, y, kToTopSpeed);
  sprite_x_vel[k] = pt.x;
  sprite_y_vel[k] = pt.y;
  MoveAndTakeHits(k);
  if ((uint16)(Sprite_GetX(k) - x) < kTopBoxSize && (uint16)(Sprite_GetY(k) - y) < kTopBoxSize) {
    sprite_ai_state[k] = kStateCharge;
    sprite_delay_main[k] = kChargeWait;
  }
}

static void Charge(int k) {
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
    sprite_ai_state[k] = kStateSwim;
    sprite_delay_aux1[k] = kSwimTime;
    SwimSpeed(k);
  }
}

static void MeetWall(int k) {
  uint8 hit = Sprite_CheckTileCollision(k);
  if (!hit)
    return;
  if (sprite_ai_state[k] != kStateSwim)
    Sprite_ZeroVelocity_XY(k);
  else if (hit & 3)
    sprite_x_vel[k] = -sprite_x_vel[k];
  else
    sprite_y_vel[k] = -sprite_y_vel[k];
}

static void RunState(int k) {
  static void (*const kStates[8])(int k) = { Drift, Slow, SwellRing, Jump, Land, Swim, GoToTop, Charge };
  if (sprite_ai_state[k] < 8)
    kStates[sprite_ai_state[k]](k);
}

void GbaBoss_ArrghusPrep(int k) {
  sprite_bump_damage[k] = (sprite_bump_damage[k] & 0xf0) | kTouchDamageClass;
  sprite_oam_flags[k] = (sprite_oam_flags[k] & 0xf1) | 2;
  sprite_health[k] <<= 2;
}

void GbaBoss_Arrghus(int k) {
  static const uint8 kGfx[9] = { 1, 1, 1, 2, 2, 1, 1, 0, 0 };
  sprite_obj_prio[k] |= 0x30;
  Arrghus_Draw(k);
  if ((sprite_state[k] != 9 || sprite_z[k] < 96) && Sprite_ReturnIfInactive(k))
    return;
  Arrghus_HandlePuffs(k);
  overlord_x_lo[4] = 1;
  if ((sprite_hit_timer[k] & 127) == 2) {
    StartJump(k);
    sprite_flags3[k] = 64;
  }
  if (Sprite_ReturnIfRecoiling(k))
    return;
  Sprite_CheckDamageToLink(k);
  if (!(sprite_subtype2[k]++ & 3)) {
    if (++sprite_G[k] == 9)
      sprite_G[k] = 0;
    sprite_graphics[k] = kGfx[sprite_G[k]];
  }
  MeetWall(k);
  RunState(k);
}

static void SmallPrepTimer(int k) {
  sprite_delay_aux1[k] = (GetRandomNumber() & 0x3f) + 0x80;
}

void GbaBoss_ArrghiPrep(int k) {
  sprite_bump_damage[k] = (sprite_bump_damage[k] & 0xf0) | kTouchDamageClass;
  sprite_health[k] <<= 2;
  sprite_flags2[k] = kSmallPieces;
  SmallPrepTimer(k);
}

bool GbaBoss_ArrghiZaps(int k) {
  return sprite_delay_aux2[k] != 0;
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

/** In this room the small ones wear the jellyfish enemy's pictures (routine 0x080E1544), its
    zap included, and keep their own colours. */
static void SmallDraw(int k) {
  if (sprite_graphics[k] != kSmallZapPicture) {
    RedBari_Draw(k);
    return;
  }
  uint8 type = sprite_type[k];
  sprite_type[k] = kTypeBari;
  SpriteDraw_SingleLarge(k);
  sprite_type[k] = type;
}

/** Its two swimming pictures in turn, and the zap every other time while it flashes. */
static uint8 SmallPicture(int k) {
  static const uint8 kGfx[8] = { 0, 1, 0, 0, 0, 0, 0, 1 };
  uint8 swim = kGfx[++sprite_subtype2[k] >> 3 & 7];
  return sprite_delay_aux2[k] ? frame_counter >> 1 & 2 : swim;
}

static bool SmallOnHook(int k) {
  if (!sprite_B[k])
    return false;
  int j = sprite_B[k] - 1;
  if (ancilla_type[j]) {
    sprite_x_lo[k] = ancilla_x_lo[j];
    sprite_x_hi[k] = ancilla_x_hi[j];
    sprite_y_lo[k] = ancilla_y_lo[j];
    sprite_y_hi[k] = ancilla_y_hi[j];
    sprite_oam_flags[k] = 5;
    sprite_flags3[k] &= ~0x40;
    return true;
  }
  sprite_ai_state[k] = kSmallLoose;
  sprite_B[k] = 0;
  sprite_delay_main[k] = 32;
  return false;
}

static void SmallGoHome(int k) {
  if ((k ^ frame_counter) & 3)
    return;
  uint16 x = overlord_y_lo[k + 7] << 8 | overlord_x_lo[k + 7];
  uint16 y = overlord_gen3[k + 7] << 8 | overlord_gen1[k + 7];
  ProjectSpeedRet pt = Sprite_ProjectSpeedTowardsLocation(k, x, y, 4);
  sprite_y_vel[k] = pt.y;
  sprite_x_vel[k] = pt.x;
  if ((uint8)(sprite_x_lo[k] - overlord_x_lo[k + 7] + 8) < 16 && (uint8)(sprite_y_lo[k] - overlord_gen1[k + 7] + 8) < 16) {
    sprite_ai_state[k] = 0;
    sprite_oam_flags[k] = 0xd;
    sprite_flags3[k] |= 0x40;
  }
}

/** A loose one whose timer ran out flashes or waits again, at even odds. */
static void SmallFlashStep(int k) {
  if (!sprite_ai_state[k])
    return;
  if (sprite_ai_state[k] == kSmallLoose && !sprite_delay_aux1[k]) {
    if (GetRandomNumber() & 1) {
      SmallPrepTimer(k);
    } else {
      sprite_delay_aux2[k] = kSmallFlashTime;
      sprite_ai_state[k] = kSmallFlashing;
    }
  } else if (!sprite_delay_aux2[k]) {
    SmallPrepTimer(k);
    sprite_ai_state[k] = kSmallLoose;
  }
}

void GbaBoss_Arrghi(int k) {
  sprite_obj_prio[k] |= 0x30;
  SmallDraw(k);
  if (Sprite_ReturnIfInactive(k))
    return;
  sprite_graphics[k] = SmallPicture(k);
  if (SmallOnHook(k))
    return;
  if (!sprite_delay_main[k])
    Sprite_CheckDamageToLink(k);
  if (!sprite_ai_state[k]) {
    sprite_x_lo[k] = overlord_x_lo[k + 7];
    sprite_x_hi[k] = overlord_y_lo[k + 7];
    sprite_y_lo[k] = overlord_gen1[k + 7];
    sprite_y_hi[k] = overlord_gen3[k + 7];
    return;
  }
  Sprite_CheckDamageFromLink(k);
  SmallGoHome(k);
  Sprite_MoveXY(k);
  SmallFlashStep(k);
}
