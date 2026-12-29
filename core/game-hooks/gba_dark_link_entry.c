/* @layer core-game-hooks @kind native */
#include "gba_dark_link_internal.h"

#include "gba_boss.h"

#include "src/misc.h"
#include "src/sprite_main.h"

/**
 * How the last boss enters each of its states: the cartridge's short routines that set the
 * state, its counters, its pose and its first frame.
 */
enum {
  kFullHealth = 0xff,
  kArrivalHeight = 112,
  kArrivalFrame = 6,
  kTouchDamageClass = 5,
  kSlashRepeatMask = 7,
  kSlashRepeatMost = 3,
  kJumpBackSpeed = 0x14,
  kShotSlashSpeed = 0x20,
  kShotSlashFrames = 0x20,
  kWindUpFrames = 0x30,
  kNextArrivalFrames = 0x70,
};

// Back to standing still (the tail every cartridge state ends with).
void GbaDarkLink_Stand(int k, uint8 timer) {
  dl_a(k) = 0;
  dl_frame(k) = 0;
  dl_state(k) = kDl_Idle;
  dl_timer(k) = timer;
  dl_pose(k) = kDlPose_Walk;
  dl_untouchable(k) = 0;
  GbaDarkLink_SetTouchDamage(k, kTouchDamageClass);
}

// The cartridge's routine at 0x08112E80: unseen and out of reach, high above its corner.
void GbaDarkLink_Arrive(int k, uint8 timer) {
  int point = kDlTab_SpawnPoints + dl_phase(k) * 4;
  dl_facing(k) = kDlFace_Down;
  dl_timer(k) = timer;
  dl_state(k) = kDl_Arrive;
  dl_a(k) = 0;
  dl_hidden(k) = 1;
  dl_pose(k) = kDlPose_Fall;
  dl_frame(k) = kArrivalFrame;
  dl_untouchable(k) = 1;
  sprite_health[k] = kFullHealth;
  sprite_hit_timer[k] = 0;
  sprite_F[k] = 0;
  Sprite_SetX(k, GbaDarkLink_RoomX(k, GbaDarkLink_Word(point)));
  Sprite_SetY(k, GbaDarkLink_RoomY(k, GbaDarkLink_Word(point + 2)));
  sprite_z[k] = kArrivalHeight;
  sprite_z_subpos[k] = 0;
  sprite_z_vel[k] = 0;
  GbaDarkLink_Halt(k);
  GbaBoss_StartMusic();
}

// 0x08113108.
void GbaDarkLink_StartDefeat(int k) {
  dl_state(k) = kDl_Defeat;
  dl_pose(k) = kDlPose_Twirl;
  dl_a(k) = 0;
  dl_frame(k) = GbaDarkLink_Byte(kDlTab_DefeatFrames);
  dl_timer(k) = GbaDarkLink_Byte(kDlTab_DefeatTimers);
  dl_untouchable(k) = 1;
  GbaDarkLink_Halt(k);
  GbaAlttp_SpriteSound(k, kDlSound_Defeat);
  if (dl_phase(k) == kDarkLinkPhases)
    flag_block_link_menu = 1;
}

// The one that fell goes in a cloud, and the next comes down in its own corner: 0x081131A8's end.
void GbaDarkLink_SpawnNext(int k) {
  Sprite_SpawnPoofGarnish(k);
  dl_hidden(k) = 1;
  if (dl_phase(k) == kDarkLinkPhases)
    GbaDarkLink_StartWinScene(k);
  else
    GbaDarkLink_Arrive(k, kNextArrivalFrames);
}

// 0x08112094.
void GbaDarkLink_StartSlash(int k) {
  uint8 repeats = (GetRandomNumber() & kSlashRepeatMask) + 1;
  dl_a(k) = 0;
  dl_timer(k) = kWindUpFrames;
  dl_state(k) = kDl_Slash;
  dl_pose(k) = kDlPose_Slash;
  dl_frame(k) = 0;
  dl_b(k) = repeats > kSlashRepeatMost ? 1 : repeats;
}

// 0x08112408.
void GbaDarkLink_StartSpinDash(int k) {
  dl_a(k) = 0;
  dl_timer(k) = kWindUpFrames;
  dl_state(k) = kDl_SpinDash;
  dl_pose(k) = kDlPose_Slash;
  dl_frame(k) = 0;
}

// 0x081127B8.
void GbaDarkLink_StartLeap(int k) {
  dl_b(k) = 0;
  dl_timer(k) = GbaDarkLink_Byte(kDlTab_LeapTimers);
  dl_frame(k) = GbaDarkLink_Byte(kDlTab_LeapFrames);
  dl_facing(k) = kDlFace_Down;
  dl_pose(k) = kDlPose_Leap;
  dl_state(k) = kDl_Leap;
  dl_untouchable(k) = 1;
}

// 0x08113AA8.
void GbaDarkLink_StartCharge(int k) {
  dl_a(k) = 0;
  dl_frame(k) = 0;
  dl_pose(k) = kDlPose_SwordOut;
  dl_state(k) = kDl_Charge;
}

// 0x08113238: away from the player's swing.
void GbaDarkLink_StartJumpBack(int k) {
  dl_state(k) = kDl_JumpBack;
  dl_a(k) = 0;
  dl_b(k) = 0;
  dl_timer(k) = GbaDarkLink_Byte(kDlTab_JumpBackTimers);
  GbaDarkLink_AimAtPlayer(k, kJumpBackSpeed);
  sprite_x_vel[k] = -sprite_x_vel[k];
  sprite_y_vel[k] = -sprite_y_vel[k];
  dl_untouchable(k) = 1;
  GbaAlttp_SpriteSound(k, kDlSound_JumpBack);
}

// 0x0811223C: the last one's slash that throws a shot.
void GbaDarkLink_StartShotSlash(int k) {
  dl_a(k) = 0;
  dl_state(k) = kDl_ShotSlash;
  dl_pose(k) = kDlPose_Slash;
  dl_frame(k) = 0;
  dl_timer(k) = kShotSlashFrames;
  GbaDarkLink_AimAtPlayer(k, kShotSlashSpeed);
}

// 0x081134D0: gone in a cloud while the player spins or holds the sword charged.
void GbaDarkLink_StartCounter(int k, uint8 kind) {
  dl_state(k) = kDl_Counter;
  dl_untouchable(k) = 1;
  dl_hidden(k) = 1;
  dl_charge_watch(k) = 0;
  dl_timer(k) = kWindUpFrames;
  dl_a(k) = 0;
  dl_b(k) = kind;
  GbaDarkLink_Halt(k);
  GbaDarkLink_Poof(k);
  GbaAlttp_SpriteSound(k, kDlSound_Vanish);
}
