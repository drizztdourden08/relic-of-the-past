/* @layer core-game-hooks @kind native */
#include "gba_dark_link_internal.h"

#include "src/player.h"

/**
 * How one of the four comes and goes: the drop into the room (0x08112FB0), the spin it does
 * when beaten (0x081131A8), the vanishing that answers a held or a spinning sword (0x08113550)
 * and the wait for the player at the door (0x08113A60).
 */
enum {
  kDropTimer = 0x30,
  kDropSoundAt = 5,
  kLandTimer = 0x50,
  kLandPoseBelow = 0x48,
  kLandRest = 0x30,
  kDefeatSteps = 15,
  kCounterSpeed = 0x12,
  kCounterWait = 0x30,
  kCounterShowTimer = 0x20,
  kCounterRest = 10,
  kIntroLine = 0x17f,
  kFirstArrivalTimer = 0x20,
  kRoomSpan = 0x200,
};

void GbaDarkLink_Arriving(int k) {
  if (dl_a(k) == 0) {
    sprite_z_vel[k] = 0;
    if (dl_timer(k) != 0)
      return;
    dl_a(k) = 1;
    dl_timer(k) = kDropTimer;
    dl_hidden(k) = 0;
    dl_pose(k) = kDlPose_Leap;
    dl_frame(k) = 0x14;
    return;
  }
  if (dl_a(k) == 1) {
    if (dl_timer(k) == kDropSoundAt)
      GbaAlttp_SpriteSound(k, kDlSound_Leap);
    sprite_z_vel[k]--;
    if (!sign8(sprite_z[k]) && sprite_z[k] != 0)
      return;
    GbaAlttp_SpriteSound(k, kDlSound_Land);
    sprite_z_vel[k] = 0;
    sprite_z[k] = 0;
    dl_a(k) = 2;
    dl_timer(k) = kLandTimer;
    dl_untouchable(k) = 0;
    return;
  }
  if (dl_timer(k) < kLandPoseBelow) {
    dl_pose(k) = kDlPose_Land;
    dl_frame(k) = 0;
  }
  if (dl_timer(k) == 0)
    GbaDarkLink_Stand(k, kLandRest);
}

void GbaDarkLink_Defeat(int k) {
  if (dl_timer(k) != 0)
    return;
  if (++dl_a(k) == kDefeatSteps) {
    GbaDarkLink_SpawnNext(k);
    return;
  }
  dl_frame(k) = GbaDarkLink_Byte(kDlTab_DefeatFrames + dl_a(k));
  dl_timer(k) = GbaDarkLink_Byte(kDlTab_DefeatTimers + dl_a(k));
}

// Gone from sight, it follows the player until the sword is let go, then shows again.
static bool CounterMayShow(int k) {
  if (dl_b(k) == 0)
    return !GbaDarkLink_PlayerSpins();
  if (GbaDarkLink_PlayerHoldsCharge())
    return false;
  return ++dl_charge_watch(k) > kCounterWait;
}

void GbaDarkLink_Counter(int k) {
  if (dl_a(k) == 0) {
    if (dl_timer(k) == 0)
      dl_a(k) = 1;
    return;
  }
  if (dl_a(k) == 1) {
    GbaDarkLink_AimAtPlayer(k, kCounterSpeed);
    GbaDarkLink_FacePlayer(k);
    if (!CounterMayShow(k))
      return;
    dl_a(k) = 2;
    dl_timer(k) = kCounterShowTimer;
    GbaDarkLink_Poof(k);
    GbaAlttp_SpriteSound(k, kDlSound_Appear);
    return;
  }
  GbaDarkLink_Halt(k);
  if (dl_timer(k) != 0)
    return;
  GbaDarkLink_Stand(k, kCounterRest);
  dl_charge_watch(k) = 0;
  dl_hidden(k) = 0;
}

// The fight starts when the player has walked up from the door to the cartridge's line, 0x17F
// pixels down the room.
void GbaDarkLink_Intro(int k) {
  if ((link_y_coord & (kRoomSpan - 1)) > kIntroLine)
    return;
  if (!GbaDarkLink_IntroScene(k))
    return;
  GbaDarkLink_Arrive(k, kFirstArrivalTimer);
}
