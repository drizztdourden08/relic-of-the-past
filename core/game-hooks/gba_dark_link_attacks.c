/* @layer core-game-hooks @kind native */
#include "gba_dark_link_internal.h"

/**
 * Three of the last boss's attacks, one cartridge routine each: the slash (0x08112104), the
 * spin dash (0x0811246C) and the leap (0x08112848).
 */
enum {
  kSwordFrames = 9,
  kSlashCountedFrame = 8,
  kSpinSteps = 12,
  kSpinFirstLoopStep = 2,
  kSpinLoops = 3,
  kSpinSpeed = 0x24,
  kSpinBoxOffset = -10,
  kSpinBoxSize = 0x28,
  kLeapSteps = 5,
  kLeapRiseStep = 2,
  kLeapHangStep = 3,
  kLeapFallStep = 4,
  kLeapRiseSpeed = 0x20,
  kLeapSpeed = 0x30,
  kLeapFallSpeed = 0x40,
  kLeapFallFrame = 0x15,
  kLeapLandFrame = 0x16,
  kSlamReach = 16,
  kSlamBoxX = 2,
  kSlamBoxY = 5,
  kSlamBoxSize = 0x0f,
  kShakeFrames = 0x1d,
  kShortRest = 0x10,
  kLongRest = 0x30,
};

static bool EvenFrame(void) {
  return !(frame_counter & 1);
}

static uint8 RestAfterAttack(int k) {
  return GbaDarkLink_IsLastPhase(k) ? kShortRest : kLongRest;
}

void GbaDarkLink_Slash(int k) {
  if (EvenFrame()) {
    dl_frame(k)++;
    if (dl_frame(k) == 1)
      GbaAlttp_SpriteSound(k, kDlSound_Slash);
    if (dl_frame(k) == kSlashCountedFrame)
      dl_a(k)++;
  }
  if (dl_frame(k) == kSwordFrames)
    dl_frame(k) = 0;
  GbaDarkLink_Halt(k);
  GbaDarkLink_SwordStrike(k, true);
  if (dl_a(k) == dl_b(k))
    GbaDarkLink_Stand(k, kShortRest);
}

static void SpinTravel(int k) {
  uint8 wall = sprite_wallcoll[k];
  if (dl_b(k) >= kSpinFirstLoopStep)
    GbaDarkLink_StrikePlayer(k, kSpinBoxOffset, kSpinBoxOffset, kSpinBoxSize);
  if (wall != 0 && GbaDarkLink_IsLastPhase(k))
    GbaDarkLink_AimAtPlayer(k, kSpinSpeed);
  else if (wall == 1 || wall == 2)
    sprite_x_vel[k] = -sprite_x_vel[k];
  else if (wall != 0)
    sprite_y_vel[k] = -sprite_y_vel[k];
  if (dl_timer(k) != 0)
    return;
  if (dl_b(k) == kSpinFirstLoopStep)
    GbaAlttp_SpriteSound(k, kDlSound_Spin);
  if (++dl_b(k) == kSpinSteps) {
    dl_c(k)++;
    dl_b(k) = kSpinFirstLoopStep;
  }
  dl_timer(k) = GbaDarkLink_Byte(kDlTab_SpinTimers + dl_b(k)) << 1;
  dl_frame(k) = GbaDarkLink_Byte(kDlTab_SpinFrames + dl_facing(k) * kSpinSteps + dl_b(k));
  if (dl_c(k) == kSpinLoops)
    GbaDarkLink_Stand(k, RestAfterAttack(k));
}

void GbaDarkLink_SpinDash(int k) {
  if (dl_a(k) >= 2) {
    SpinTravel(k);
    return;
  }
  if (dl_a(k) == 0) {
    if (EvenFrame())
      dl_frame(k)++;
    GbaDarkLink_Halt(k);
    if (dl_frame(k) != kSwordFrames)
      return;
    dl_a(k) = 1;
    dl_frame(k) = 0;
    dl_pose(k) = kDlPose_SwordOut;
    dl_timer(k) = kLongRest;
    return;
  }
  if (dl_timer(k) != 0)
    return;
  GbaDarkLink_AimAtPlayer(k, kSpinSpeed);
  dl_a(k) = 2;
  dl_pose(k) = kDlPose_Spin;
  dl_b(k) = 0;
  dl_c(k) = 0;
  dl_timer(k) = GbaDarkLink_Byte(kDlTab_SpinTimers);
  dl_frame(k) = GbaDarkLink_Byte(kDlTab_SpinFrames + dl_facing(k) * kSpinSteps);
}

static void LeapFall(int k) {
  if (sprite_z[k] >= 1 && sprite_z[k] <= kSlamReach) {
    GbaAlttp_SpriteSound(k, kDlSound_Slam);
    GbaDarkLink_StrikePlayer(k, kSlamBoxX, kSlamBoxY, kSlamBoxSize);
  }
  if (sprite_z[k] != 0) {
    sprite_z_vel[k] = (uint8)-kLeapFallSpeed;
    dl_frame(k) = kLeapFallFrame;
  }
  if (sign8(sprite_z[k])) {
    dl_untouchable(k) = 0;
    sprite_z_vel[k] = 0;
    sprite_z[k] = 0;
    dl_frame(k) = kLeapLandFrame;
    dl_shake(k) = kShakeFrames;
  }
  GbaDarkLink_Halt(k);
}

static void LeapMove(int k) {
  if (dl_b(k) == kLeapRiseStep) {
    sprite_z_vel[k] = kLeapRiseSpeed + dl_timer(k);
    GbaDarkLink_AimAtPlayer(k, kLeapSpeed);
  } else if (dl_b(k) == kLeapHangStep) {
    sprite_z_vel[k] = 0;
    GbaDarkLink_Halt(k);
  } else if (dl_b(k) == kLeapFallStep) {
    LeapFall(k);
  } else {
    sprite_z_vel[k] = 0;
    sprite_z[k] = 0;
  }
}

void GbaDarkLink_Leap(int k) {
  int timers = GbaDarkLink_IsLastPhase(k) ? kDlTab_LastLeapTimers : kDlTab_LeapTimers;
  LeapMove(k);
  if (dl_timer(k) != 0)
    return;
  dl_b(k)++;
  if (dl_b(k) == kLeapRiseStep)
    GbaAlttp_SpriteSound(k, kDlSound_Leap);
  if (dl_b(k) == kLeapSteps) {
    GbaDarkLink_Stand(k, RestAfterAttack(k));
    return;
  }
  dl_timer(k) = GbaDarkLink_Byte(timers + dl_b(k));
  dl_frame(k) = GbaDarkLink_Byte(kDlTab_LeapFrames + dl_b(k));
}
