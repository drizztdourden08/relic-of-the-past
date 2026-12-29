/* @layer core-game-hooks @kind native */
/**
 * How Link moves during the turns he bought with the riddle quest's sword technique.
 *
 * He is pushed the way he faces at first, then steered with the pad. Stairs and pits slow him
 * as they slow his walk, and a slowed walk ends the technique.
 */
#include "gba_hurricane_internal.h"

#include "src/player.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"

enum {
  kStairsSubmodule = 8,
  kStairsSubmoduleOther = 16,
  kPitPull = 3,
  kPitPullTop = 48,
  kPitPullStep = 8,
  kPitPullRest = 32,
  kSlowTop = 16,
};

// The first frame of a bought turn starts it moving the way Link faces.
void GbaHurricane_Steer(const uint8 *spin) {
  link_direction = joypad1H_last & 0xf;
  link_direction_last = link_direction;
  if (step_counter_for_spin_attack < spin[kSpin_RestartStep])
    return;
  if (step_counter_for_spin_attack == spin[kSpin_RestartStep] && link_actual_vel_y == 0 && link_actual_vel_x == 0) {
    int facing = link_direction_facing >> 1;
    if (facing > 1)
      link_actual_vel_x = spin[kSpin_Pushes + facing];
    else
      link_actual_vel_y = spin[kSpin_Pushes + facing];
  }
  if (link_direction != 0)
    return;
  if ((int8)link_actual_vel_x > 0)
    link_direction |= 1;
  else if ((int8)link_actual_vel_x < 0)
    link_direction |= 2;
  if ((int8)link_actual_vel_y > 0)
    link_direction |= 4;
  else if ((int8)link_actual_vel_y < 0)
    link_direction |= 8;
  link_direction_last = link_direction;
}

// The walk's slowing by stairs and by the pull of a pit, which also ends the technique.
static uint8 SlowedSpeed(const uint8 *spin, uint8 speed) {
  if (player_near_pit_state) {
    if (player_near_pit_state == kPitPull)
      link_speed_modifier = link_speed_modifier < kPitPullTop ? link_speed_modifier + kPitPullStep : kPitPullRest;
    return speed;
  }
  if (!link_speed_modifier)
    return speed;
  link_player_handler_state = kPlayerState_Ground;
  bool stairs = submodule_index == kStairsSubmodule || submodule_index == kStairsSubmoduleOther;
  speed = spin[kSpin_SlowSpeeds + stairs];
  if (link_speed_modifier == 1)
    return speed;
  if (link_speed_modifier < kSlowTop) {
    link_speed_modifier++;
    return 0;
  }
  link_speed_modifier = 0;
  link_speed_setting = 0;
  return speed;
}

void GbaHurricane_SetVelocity(const uint8 *spin) {
  if ((submodule_index == 2 && main_module_index == 14) || link_prevent_from_moving) {
    link_y_coord_safe_return_lo = link_y_coord;
    link_y_coord_safe_return_hi = link_y_coord >> 8;
    link_x_coord_safe_return_lo = link_x_coord;
    link_x_coord_safe_return_hi = link_x_coord >> 8;
    Link_HandleVelocityAndSandDrag(link_x_coord, link_y_coord);
    return;
  }
  bool diagonal = (link_direction & 0xc) != 0 && (link_direction & 3) != 0;
  link_actual_vel_x = link_actual_vel_y = 0;
  link_y_page_movement_delta = link_x_page_movement_delta = 0;
  uint8 speed = SlowedSpeed(spin, spin[kSpin_Speeds + diagonal]);
  uint8 vel = link_speed_modifier + speed;
  if (link_direction & 3)
    link_actual_vel_x = (link_direction & 2) ? -vel : vel;
  if (link_direction & 0xc)
    link_actual_vel_y = (link_direction & 8) ? -vel : vel;
  link_actual_vel_z = 0xff;
  link_z_coord = 0xffff;
  link_subpixel_z = 0;
}
