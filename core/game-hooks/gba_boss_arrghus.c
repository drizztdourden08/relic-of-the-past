/* @layer core-game-hooks @kind native */
#include "gba_boss.h"
#include "gba_boss_arrghus_internal.h"

#include "src/variables.h"
#include "src/misc.h"
#include "src/sprite.h"
#include "src/sprite_main.h"

/**
 * The water boss of arena 0xCD, as the cartridge runs it (routine 0x0810BEB0).
 *
 * It has four times the health and the hardest touch damage. Once its ring is gone it jumps and
 * comes down on the player after every hit, as in the base game, and it lands with one axis at
 * double speed. What it does between two jumps is in gba_boss_arrghus_swim.c.
 */

static void StartJump(int k) {
  sprite_ai_state[k] = kArrghus_Jump;
  SpriteSfx_QueueSfx3WithPan(k, 0x32);
  sprite_subtype2[k] = 0;
}

static void NextMove(int k) {
  if (!Sprite_CheckIfScreenIsClear()) {
    if (++overlord_x_lo[3] == 4) {
      overlord_x_lo[3] = 0;
      sprite_ai_state[k] = kArrghus_SwellRing;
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
    sprite_ai_state[k] = kArrghus_Slow;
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
  sprite_ai_state[k] = kArrghus_Drift;
  NextMove(k);
}

static void SwellRing(int k) {
  uint8 t = sprite_delay_main[k];
  overlord_x_lo[4] = 8;
  if (t < 32) {
    if (sign8(--overlord_x_lo[2])) {
      overlord_x_lo[2] = 0;
      sprite_ai_state[k] = kArrghus_Slow;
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
  sprite_ai_state[k] = kArrghus_Land;
  sprite_z_vel[k] = 0;
  sprite_x_lo[k] = link_x_coord;
  sprite_y_lo[k] = link_y_coord;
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
  sprite_ai_state[k] = kArrghus_Swim;
  sprite_delay_main[k] = 32;
  SpriteSfx_QueueSfx3WithPan(k, 0x3);
  GbaArrghus_SwimSpeed(k);
}

static void MeetWall(int k) {
  uint8 hit = Sprite_CheckTileCollision(k);
  if (!hit)
    return;
  if (sprite_ai_state[k] != kArrghus_Swim)
    Sprite_ZeroVelocity_XY(k);
  else if (hit & 3)
    sprite_x_vel[k] = -sprite_x_vel[k];
  else
    sprite_y_vel[k] = -sprite_y_vel[k];
}

static void RunState(int k) {
  static void (*const kStates[kArrghus_StateCount])(int k) = {
    Drift, Slow, SwellRing, Jump, Land, GbaArrghus_Swim, GbaArrghus_GoToTop, GbaArrghus_Charge};
  if (sprite_ai_state[k] < kArrghus_StateCount)
    kStates[sprite_ai_state[k]](k);
}

void GbaBoss_ArrghusPrep(int k) {
  sprite_bump_damage[k] = (sprite_bump_damage[k] & 0xf0) | kArrghusTouchDamageClass;
  sprite_oam_flags[k] = (sprite_oam_flags[k] & 0xf1) | 2;
  sprite_health[k] <<= 2;
}

void GbaBoss_Arrghus(int k) {
  static const uint8 kGfx[9] = {1, 1, 1, 2, 2, 1, 1, 0, 0};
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
