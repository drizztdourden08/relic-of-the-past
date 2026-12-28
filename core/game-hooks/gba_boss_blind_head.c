/* @layer core-game-hooks @kind native */
#include "gba_boss.h"

#include "src/variables.h"
#include "src/misc.h"
#include "src/sprite.h"
#include "src/sprite_main.h"

/**
 * The loose heads of the thief boss in arena 0xEC, as the cartridge runs them (routines
 * 0x080FFB18 and 0x080FFDD8, tables 0x0817AD78).
 *
 * A head drifts around the room at half the base game's speed. Until one head has hit the
 * boss the heads spit nothing and stop for a while every 128 frames. After that they never
 * stop and spit a fireball every 128 frames. A sword hit does not hurt a head: it sends the
 * head flying away from the player. A flying head that meets the boss counts as a hit on
 * him and is used up. One that bounces off three walls calms down and drifts again.
 */

enum {
  kPartHead = 2,
  kPartStruckHead = 3,
  kStateInRobe = 6,
  kStateRerobe = 7,
  kSpitMask = 0x7f,
  kRestTime = 0x58,
  kAimedShotEvery = 4,
  kAimedShotSpeed = 32,
  kStruckSpeed = 0x30,
  kBouncesToCalm = 3,
  kStruckBoxSize = 0x0f,
  kCalmGuardTime = 0x30,
};

static const uint8 kHeadChar[16] = { 0x86, 0x86, 0x84, 0x82, 0x80, 0x82, 0x84, 0x86,
                                     0x86, 0x86, 0x88, 0x8a, 0x8c, 0x8a, 0x88, 0x86 };
static const uint8 kHeadFlip[16] = { 0, 0, 0, 0, 0, 0x40, 0x40, 0x40, 0x40, 0x40, 0x40, 0x40, 0, 0, 0, 0 };
static const int8 kDriftSpeedX[2] = { 32, -32 };
static const int8 kDriftSpeedY[2] = { 24, -24 };
static const uint8 kTurnAtX[2] = { 0x98, 0x58 };
static const uint8 kTurnAtY[2] = { 0xb0, 0x50 };

static void DrawHead(int k) {
  sprite_obj_prio[k] |= 0x30;
  SpriteDraw_SingleLarge(k);
  OamEnt *oam = GetOamCurPtr();
  int j = sprite_head_dir[k];
  oam->charnum = kHeadChar[j];
  oam->flags = (oam->flags & 0x3f) | kHeadFlip[j];
}

/** The start both kinds of head share. Returns false when the head does nothing this frame. */
static bool HeadRuns(int k) {
  if (Sprite_ReturnIfInactive(k))
    return false;
  if (sprite_F[k] == 14)
    sprite_F[k] = 8;
  if (Sprite_ReturnIfRecoiling(k))
    return false;
  if (sign8(--sprite_subtype[k])) {
    sprite_subtype[k] = 2;
    sprite_head_dir[k] = (sprite_head_dir[k] + 1) & 15;
  }
  return true;
}

/** The sword sends a head flying away from the player. Touching one still hurts. */
static void SwordAndTouch(int k) {
  if (Sprite_CheckDamageFromLink(k)) {
    ProjectSpeedRet toward = Sprite_ProjectSpeedTowardsLink(k, kStruckSpeed);
    sprite_A[k] = kPartStruckHead;
    sprite_x_vel[k] = (uint8)-toward.x;
    sprite_y_vel[k] = (uint8)-toward.y;
    sprite_ai_state[k] = 0;
  }
  Sprite_CheckDamageToLink(k);
}

static void SpitFireball(int k) {
  int j = Blind_SpitFireball(k, kSpitMask);
  if (j < 0 || !sign8(--sprite_z_subpos[k]))
    return;
  sprite_z_subpos[k] = kAimedShotEvery;
  ProjectSpeedRet toward = Sprite_ProjectSpeedTowardsLink(k, kAimedShotSpeed);
  sprite_x_vel[j] = toward.x;
  sprite_y_vel[j] = toward.y;
}

/** Move the speed one step toward its limit. It stops for good at half the limit. */
static void Steer(uint8 *speed, int8 limit) {
  int8 now = (int8)*speed;
  if (now != limit && now != limit / 2)
    *speed += limit < 0 ? -1 : 1;
}

static void Drift(int k) {
  int j = sprite_G[k] & 1;
  Steer(&sprite_x_vel[k], kDriftSpeedX[j]);
  if ((sprite_x_lo[k] & ~1) == kTurnAtX[j])
    sprite_G[k]++;
  j = sprite_anim_clock[k] & 1;
  Steer(&sprite_y_vel[k], kDriftSpeedY[j]);
  if ((sprite_y_lo[k] & ~1) == kTurnAtY[j])
    sprite_anim_clock[k]++;
  if (!sprite_F[k])
    Sprite_MoveXY(k);
}

void GbaBoss_BlindHead(int k) {
  DrawHead(k);
  if (!HeadRuns(k) || sprite_delay_main[k])
    return;
  SwordAndTouch(k);
  sprite_subtype2[k]++;
  if (GbaBoss_BlindHeadHasHit())
    SpitFireball(k);
  else if (!(sprite_subtype2[k] & kSpitMask))
    sprite_delay_aux1[k] = kRestTime;
  if (sprite_delay_aux1[k]) {
    sprite_subtype2[k] = 0;
    return;
  }
  Drift(k);
}

static bool TouchesBody(int k, int body) {
  SpriteHitBox hb = { 0 };
  hb.r0_xlo = sprite_x_lo[k];
  hb.r8_xhi = sprite_x_hi[k];
  hb.r1_ylo = sprite_y_lo[k];
  hb.r9_yhi = sprite_y_hi[k];
  hb.r2 = kStruckBoxSize;
  hb.r3 = kStruckBoxSize;
  Sprite_SetupHitBox(body, &hb);
  return CheckIfHitBoxesOverlap(&hb);
}

static int8 Quarter(uint8 speed) {
  return (int8)speed / 4;
}

/** After three walls the head drifts again from where it is, at a quarter of its speed. */
static void CalmDown(int k) {
  uint8 ground_y = sprite_y_lo[k] - sprite_z[k];
  sprite_A[k] = kPartHead;
  sprite_ai_state[k] = 0;
  sprite_x_vel[k] = (uint8)Quarter(sprite_x_vel[k]);
  sprite_y_vel[k] = (uint8)Quarter(sprite_y_vel[k]);
  sprite_G[k] = (sprite_x_lo[k] >> 7) & 1;
  sprite_anim_clock[k] = (ground_y >> 7) & 1;
  sprite_subtype2[k] = 0;
  sprite_z_subpos[k] = 0;
  sprite_delay_main[k] = 0;
  sprite_delay_aux1[k] = 0;
  sprite_delay_aux4[k] = kCalmGuardTime;
}

void GbaBoss_BlindStruckHead(int k) {
  DrawHead(k);
  if (!HeadRuns(k))
    return;
  SwordAndTouch(k);
  Sprite_MoveXY(k);
  uint8 walls = Sprite_CheckTileCollision(k);
  if (walls == 0) {
    int body = GbaBoss_BlindBody();
    if (body >= 0 && sprite_C[body] != kStateInRobe && sprite_C[body] != kStateRerobe && TouchesBody(k, body))
      GbaBoss_BlindHeadHitsBody(k, body);
    return;
  }
  if ((walls & 3) == 0)
    sprite_y_vel[k] = -sprite_y_vel[k];
  else
    sprite_x_vel[k] = -sprite_x_vel[k];
  if (++sprite_ai_state[k] == kBouncesToCalm)
    CalmDown(k);
}
