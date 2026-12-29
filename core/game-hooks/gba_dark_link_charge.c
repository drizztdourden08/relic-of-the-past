/* @layer core-game-hooks @kind native */
#include "gba_dark_link_internal.h"

/**
 * Two more of the last boss's attacks: the charge (0x08112B9C) and the slash that throws a
 * shot (0x081122E0).
 *
 * The cartridge also leaves dust behind the charge (its routine at 0x080AE848). That dust is
 * not drawn here.
 */
enum {
  kChargeFrames = 5,
  kChargeAimSpeed = 0x18,
  kChargeLineUp = 6,
  kChargeBounceFrames = 0x10,
  kShakeFrames = 0x1d,
  kShotFrame = 5,
  kShotHaltBelow = 0x10,
  kShortRest = 0x10,
  kLongRest = 0x30,
};

static bool EvenFrame(void) {
  return !(frame_counter & 1);
}

// It first walks to a point in line with the player, then runs straight until a wall stops it.
static void ChargeLineUp(int k) {
  uint8 facing = dl_facing(k);
  uint16 x = link_x_coord + (int8)GbaDarkLink_Byte(kDlTab_ChargeAimX + facing);
  uint16 y = link_y_coord + (int8)GbaDarkLink_Byte(kDlTab_ChargeAimY + facing);
  bool near_x = (uint16)(x - Sprite_GetX(k) + kChargeLineUp) < kChargeLineUp * 2;
  bool near_y = (uint16)(y - Sprite_GetY(k) + kChargeLineUp) < kChargeLineUp * 2;
  GbaDarkLink_AimAt(k, x, y, kChargeAimSpeed);
  if (!(near_x && near_y) && sprite_wallcoll[k] == 0)
    return;
  dl_a(k) = 1;
  sprite_y_vel[k] = GbaDarkLink_Byte(kDlTab_ChargeSpeedY + facing);
  sprite_x_vel[k] = GbaDarkLink_Byte(kDlTab_ChargeSpeedX + facing);
}

static void ChargeRun(int k) {
  uint8 facing = dl_facing(k);
  if (sprite_wallcoll[k] == 0)
    return;
  GbaAlttp_SpriteSound(k, kDlSound_WallHit);
  dl_a(k) = 2;
  dl_timer(k) = kChargeBounceFrames;
  sprite_y_vel[k] = -((int8)GbaDarkLink_Byte(kDlTab_ChargeSpeedY + facing) / 2);
  sprite_x_vel[k] = -((int8)GbaDarkLink_Byte(kDlTab_ChargeSpeedX + facing) / 2);
  dl_shake(k) = kShakeFrames;
}

void GbaDarkLink_Charge(int k) {
  if (EvenFrame()) {
    if (++dl_frame(k) == kChargeFrames)
      dl_frame(k) = 0;
    if (dl_pose(k) != kDlPose_Recoil && dl_frame(k) == 1)
      GbaAlttp_SpriteSound(k, kDlSound_Dash);
  }
  if (dl_a(k) == 0) {
    ChargeLineUp(k);
  } else if (dl_a(k) == 1) {
    ChargeRun(k);
  } else {
    dl_pose(k) = kDlPose_Recoil;
    dl_frame(k) = 0;
    sprite_z_vel[k] = (dl_timer(k) - kChargeBounceFrames / 2) * 2;
    if (dl_timer(k) != 0)
      return;
    GbaDarkLink_Stand(k, kLongRest);
    sprite_z_vel[k] = 0;
    sprite_z[k] = 0;
  }
}

void GbaDarkLink_ShotSlash(int k) {
  if (dl_frame(k) != kShotFrame && EvenFrame()) {
    if (dl_frame(k) == 0)
      GbaAlttp_SpriteSound(k, kDlSound_Slash);
    if (++dl_frame(k) == kShotFrame)
      GbaDarkLink_Shoot(k);
  }
  if (dl_timer(k) < kShotHaltBelow)
    GbaDarkLink_Halt(k);
  GbaDarkLink_SwordStrike(k, false);
  if (dl_timer(k) == 0)
    GbaDarkLink_Stand(k, kShortRest);
}
