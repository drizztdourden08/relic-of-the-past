/* @layer core-game-hooks @kind native */
#include "gba_dark_link_internal.h"

#include "src/misc.h"

/**
 * The last boss between attacks: standing (0x08111E58), walking up to the player (0x08111EE0)
 * with the choice of the next attack (0x081138F0 and the three after it, one for each of the
 * four), being hit (0x08112AE4) and the jump back out of a sword swing (0x081132F8).
 */
enum {
  kWalkFrames = 9,
  kWalkSpeed = 0x12,
  kWalkTimer = 0x30,
  kChargeWatchFull = 0x30,
  kFarApart = 4096,
  kLeapReach = 1369,
  kSpinReach = 2304,
  kSlashReach = 576,
  kSwingFrames = 8,
  kChargeOdds = 0x7f,
  kSpinDashOdds = 0x3f,
  kLeapOdds = 0x1f,
  kHealthToPass = 0xc0,
  kHealthToPassLast = 0x80,
  kHitRest = 8,
  kJumpBackRest = 5,
  kJumpBackFollowOdds = 3,
  kChargeDamageClass = 7,
};

void GbaDarkLink_Idle(int k) {
  if (!(frame_counter & 3))
    dl_frame(k)++;
  if (dl_frame(k) == kWalkFrames)
    dl_frame(k) = 0;
  GbaDarkLink_Halt(k);
  if (dl_timer(k) != 0)
    return;
  dl_timer(k) = kWalkTimer;
  dl_a(k) = 0;
  dl_state(k) = kDl_Walk;
  dl_frame(k) = 0;
}

static bool Chance(uint8 odds) {
  return (GetRandomNumber() & odds) == 0;
}

static bool CounterSpin(int k, uint32 apart) {
  if (!GbaDarkLink_PlayerSpins() || apart >= kSpinReach)
    return false;
  GbaDarkLink_StartCounter(k, 0);
  return true;
}

// The far attack of the first two and of the last: a run for the green one, a spin for the
// others. The blue one has none.
static bool FarAttack(int k, uint32 apart) {
  uint8 phase = dl_phase(k);
  if (phase == 2 || apart <= kFarApart)
    return false;
  if (!Chance(phase == 0 ? kChargeOdds : kSpinDashOdds))
    return false;
  if (phase == 0)
    GbaDarkLink_StartCharge(k);
  else
    GbaDarkLink_StartSpinDash(k);
  return true;
}

static void ChooseAttack(int k, uint32 apart) {
  bool leaps = dl_phase(k) >= 2;
  if (leaps && CounterSpin(k, apart))
    return;
  if (FarAttack(k, apart))
    return;
  if (leaps && apart < kLeapReach && Chance(kLeapOdds)) {
    GbaDarkLink_StartLeap(k);
    return;
  }
  if (apart < kSlashReach)
    GbaDarkLink_StartSlash(k);
}

void GbaDarkLink_Walk(int k) {
  uint32 apart = GbaDarkLink_DistanceSquared(k);
  if (!(frame_counter & 1))
    dl_frame(k)++;
  if (dl_frame(k) == kWalkFrames)
    dl_frame(k) = 0;
  GbaDarkLink_AimAtPlayer(k, kWalkSpeed);
  GbaDarkLink_FacePlayer(k);
  if (GbaDarkLink_PlayerHoldsCharge() && dl_charge_watch(k) >= kChargeWatchFull) {
    GbaDarkLink_StartCounter(k, 1);
    return;
  }
  if (apart < kLeapReach && (uint8)(button_b_frames - 1) < kSwingFrames)
    GbaDarkLink_StartJumpBack(k);
  ChooseAttack(k, apart);
}

void GbaDarkLink_Hit(int k) {
  if (sprite_F[k] != 0) {
    dl_pose(k) = kDlPose_Recoil;
    dl_frame(k) = 0;
    return;
  }
  if (sprite_health[k] >= (GbaDarkLink_IsLastPhase(k) ? kHealthToPassLast : kHealthToPass)) {
    GbaDarkLink_Stand(k, kHitRest);
    return;
  }
  dl_phase(k)++;
  GbaDarkLink_StartDefeat(k);
}

static void JumpBackLanded(int k) {
  GbaAlttp_SpriteSound(k, kDlSound_Land);
  dl_untouchable(k) = 0;
  if ((GetRandomNumber() & kJumpBackFollowOdds) == 0)
    dl_a(k) = 1;
  if (dl_a(k) == 0) {
    GbaDarkLink_Stand(k, kJumpBackRest);
  } else if (GbaDarkLink_IsLastPhase(k)) {
    GbaDarkLink_StartShotSlash(k);
  } else {
    GbaDarkLink_StartCharge(k);
    GbaDarkLink_SetTouchDamage(k, kChargeDamageClass);
  }
}

void GbaDarkLink_JumpBack(int k) {
  uint8 fall_from = GbaDarkLink_Byte(kDlTab_JumpBackTimers + 1);
  if (sprite_wallcoll[k] != 0) {
    GbaDarkLink_Halt(k);
    dl_a(k) = 1;
  }
  if (dl_b(k) == 0) {
    sprite_z_vel[k] = dl_timer(k) * 2;
  } else if (dl_b(k) == 1) {
    if (sprite_z[k] != 0)
      sprite_z_vel[k] = -((fall_from - dl_timer(k)) * 4);
    if (sign8(sprite_z[k])) {
      sprite_z_vel[k] = 0;
      sprite_z[k] = 0;
    }
  }
  if (dl_timer(k) != 0)
    return;
  dl_b(k)++;
  dl_timer(k) = GbaDarkLink_Byte(kDlTab_JumpBackTimers + (dl_b(k) & 1));
  if (dl_b(k) != 2)
    return;
  sprite_z_vel[k] = 0;
  sprite_z[k] = 0;
  JumpBackLanded(k);
}
