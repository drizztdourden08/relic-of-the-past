/* @layer core-game-hooks @kind native */
/**
 * The sword technique the riddle quest teaches.
 *
 * On a file that learned it, the sword goes on charging past the spin attack's count up to a
 * second chime. A spin released after that chime takes the sword button again while it
 * turns. A press buys one more turn for magic when the turn ends, and during bought turns
 * Link moves: pushed the way he faces at first, then steered with the pad. A turn that is
 * not paid for, or a slowed walk, ends it.
 *
 * Every count, cost, push and speed comes from the cartridge. What the spin is doing is kept
 * in the dungeon's own flags word, in bits that are never written to the save file.
 */
#include "gba_alttp_internal.h"

#include "game_hooks.h"
#include "src/ancilla.h"
#include "src/misc.h"
#include "src/player.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"

enum {
  kClimbLast,
  kChimeCount,
  kSparkleMask,
  kReleaseAbove,
  kFirstStep,
  kLastStep,
  kRestartStep,
  kSwordFrames,
  kMagicCosts,
  kPushes = kMagicCosts + 3,
  kSpeeds = kPushes + 4,
  kSlowSpeeds = kSpeeds + 2,
  kRecordSize = kSlowSpeeds + 2,
};

enum {
  // The spin's own bits in the flags word.
  kSpinMoving = 1,
  kSpinPressed = 4,
  kSpinCharged = 8,
  // Counts and ids of the base game this technique builds on.
  kBaseChargeTop = 64,
  kChimeSound = 55,
  kNoMagicSound = 60,
  kSpinSound = 35,
  kSparkType = 0x2b,
  kSparkSlots = 10,
  kSparkFreeSlots = 5,
  kLastCostLevel = 2,
  kStairsSubmodule = 8,
  kStairsSubmoduleOther = 16,
  kPitPull = 3,
  kPitPullTop = 48,
  kPitPullStep = 8,
  kPitPullRest = 32,
  kSlowTop = 16,
};

static const uint8 *Record(void) {
  if (!GbaAlttpQuestOn() || !GbaAlttp_PalaceFileFlag(kGbaPalaceFlagTechnique))
    return NULL;
  MemBlk record = GbaAlttpAsset(kGbaAssetHurricaneSpin);
  return record.size >= kRecordSize ? record.ptr : NULL;
}

static int Marker(void) {
  return GbaAlttp_PalaceFileField(kGbaPalaceFieldSpin);
}

static void SetMarker(int marker) {
  GbaAlttp_SetPalaceFileField(kGbaPalaceFieldSpin, marker);
}

void GbaAlttp_HurricaneCharge(void) {
  const uint8 *spin = Record();
  if (spin == NULL || link_spin_attack_step_counter < kBaseChargeTop)
    return;
  if (link_spin_attack_step_counter <= spin[kClimbLast]) {
    link_spin_attack_step_counter++;
    return;
  }
  if (link_spin_attack_step_counter == spin[kChimeCount]) {
    Ancilla_Sfx2_Near(kChimeSound);
    link_spin_attack_step_counter++;
  }
  if ((frame_counter & spin[kSparkleMask]) == 0)
    AncillaAdd_ChargedSpinAttackSparkle();
}

void GbaAlttp_HurricaneRelease(void) {
  const uint8 *spin = Record();
  if (spin == NULL)
    return;
  SetMarker(link_spin_attack_step_counter > spin[kReleaseAbove] ? kSpinCharged : 0);
}

void GbaAlttp_HurricaneStop(void) {
  if (Record() != NULL)
    SetMarker(0);
}

// Where the spin goes this frame: the pad, or with the pad at rest the way it already moves.
// The first frame of a bought turn starts it moving the way Link faces.
static void Steer(const uint8 *spin) {
  link_direction = joypad1H_last & 0xf;
  link_direction_last = link_direction;
  if (step_counter_for_spin_attack < spin[kRestartStep])
    return;
  if (step_counter_for_spin_attack == spin[kRestartStep] && link_actual_vel_y == 0 && link_actual_vel_x == 0) {
    int facing = link_direction_facing >> 1;
    if (facing > 1)
      link_actual_vel_x = spin[kPushes + facing];
    else
      link_actual_vel_y = spin[kPushes + facing];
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
  speed = spin[kSlowSpeeds + stairs];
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

static void SetVelocity(const uint8 *spin) {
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
  uint8 speed = SlowedSpeed(spin, spin[kSpeeds + diagonal]);
  uint8 vel = link_speed_modifier + speed;
  if (link_direction & 3)
    link_actual_vel_x = (link_direction & 2) ? -vel : vel;
  if (link_direction & 0xc)
    link_actual_vel_y = (link_direction & 8) ? -vel : vel;
  link_actual_vel_z = 0xff;
  link_z_coord = 0xffff;
  link_subpixel_z = 0;
}

static void TakePress(const uint8 *spin) {
  int marker = Marker();
  bool in_window =
      step_counter_for_spin_attack >= spin[kFirstStep] && step_counter_for_spin_attack <= spin[kLastStep];
  if ((marker & kSpinCharged) && (filtered_joypad_H & kJoypadH_B) && in_window)
    SetMarker(marker | kSpinPressed);
}

bool GbaAlttp_HurricaneMove(void) {
  const uint8 *spin = Record();
  if (spin == NULL)
    return false;
  if (!(Marker() & kSpinMoving)) {
    TakePress(spin);
    return false;
  }
  Steer(spin);
  Link_HandleDiagonalCollision();
  SetVelocity(spin);
  Link_MovePosition();
  Link_HandleCardinalCollision();
  HandleIndoorCameraAndDoors();
  if (link_player_handler_state != kPlayerState_SpinAttacking) {
    // Something else took Link over. The caller counts its timer down once and leaves, so
    // one is added to keep the timer where it was.
    SetMarker(0);
    link_delay_timer_spin_attack++;
    return true;
  }
  TakePress(spin);
  return true;
}

static bool PayForTurn(const uint8 *spin) {
  int level = link_magic_consumption > kLastCostLevel ? kLastCostLevel : link_magic_consumption;
  uint8 cost = GameHook_MagicCost(spin[kMagicCosts + level]);
  uint8 left = link_magic_power;
  if (left && (left -= cost) < 0x80) {
    link_magic_power = left;
    return true;
  }
  Ancilla_Sfx2_Near(kNoMagicSound);
  return false;
}

// The spark of a new turn: the one still on screen is started over, else a free slot.
static void Spark(void) {
  for (int k = kSparkSlots - 1; k >= 0; k--) {
    if (ancilla_type[k] == kSparkType) {
      SpinAttackSparkleA_TransmuteToNextSpark(k);
      return;
    }
  }
  for (int k = kSparkFreeSlots - 1; k >= 0; k--) {
    if (ancilla_type[k] == 0) {
      SpinAttackSparkleA_TransmuteToNextSpark(k);
      return;
    }
  }
}

bool GbaAlttp_HurricaneAgain(void) {
  const uint8 *spin = Record();
  if (spin == NULL)
    return false;
  int marker = Marker();
  if (!(marker & kSpinPressed) || !PayForTurn(spin)) {
    SetMarker(0);
    return false;
  }
  link_cant_change_direction &= ~1;
  if (link_player_handler_state != kPlayerState_SpinAttackMotion)
    button_mask_b_y = 0;
  button_b_frames = spin[kSwordFrames];
  step_counter_for_spin_attack = spin[kRestartStep];
  link_player_handler_state = kPlayerState_SpinAttacking;
  SetMarker((marker | kSpinMoving) & ~kSpinPressed);
  Ancilla_Sfx3_Near(kSpinSound);
  Spark();
  return true;
}
