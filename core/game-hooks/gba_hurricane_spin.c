/* @layer core-game-hooks @kind native */
/**
 * The sword technique the riddle quest teaches.
 *
 * On a file that learned it, the sword goes on charging past the spin attack's count up to a
 * second chime. A spin released after that chime takes the sword button again while it
 * turns. A press buys one more turn for magic when the turn ends, and during bought turns
 * Link moves (gba_hurricane_move.c). A turn that is not paid for, or a slowed walk, ends it.
 *
 * Every count, cost, push and speed comes from the cartridge. What the spin is doing is kept
 * in the dungeon's own flags word, in bits that are never written to the save file.
 */
#include "gba_alttp_internal.h"
#include "gba_hurricane_internal.h"

#include "game_hooks.h"
#include "src/ancilla.h"
#include "src/misc.h"
#include "src/player.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"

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
};

static const uint8 *Record(void) {
  if (!GbaAlttpQuestOn() || !GbaAlttp_PalaceFileFlag(kGbaPalaceFlagTechnique))
    return NULL;
  MemBlk record = GbaAlttpAsset(kGbaAssetHurricaneSpin);
  return record.size >= kSpin_RecordSize ? record.ptr : NULL;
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
  if (link_spin_attack_step_counter <= spin[kSpin_ClimbLast]) {
    link_spin_attack_step_counter++;
    return;
  }
  if (link_spin_attack_step_counter == spin[kSpin_ChimeCount]) {
    Ancilla_Sfx2_Near(kChimeSound);
    link_spin_attack_step_counter++;
  }
  if ((frame_counter & spin[kSpin_SparkleMask]) == 0)
    AncillaAdd_ChargedSpinAttackSparkle();
}

void GbaAlttp_HurricaneRelease(void) {
  const uint8 *spin = Record();
  if (spin == NULL)
    return;
  SetMarker(link_spin_attack_step_counter > spin[kSpin_ReleaseAbove] ? kSpinCharged : 0);
}

void GbaAlttp_HurricaneStop(void) {
  if (Record() != NULL)
    SetMarker(0);
}

static void TakePress(const uint8 *spin) {
  int marker = Marker();
  bool in_window =
    step_counter_for_spin_attack >= spin[kSpin_FirstStep] && step_counter_for_spin_attack <= spin[kSpin_LastStep];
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
  GbaHurricane_Steer(spin);
  Link_HandleDiagonalCollision();
  GbaHurricane_SetVelocity(spin);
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

enum { kNoItemRow = 0xff };

static bool PayForTurn(const uint8 *spin) {
  int level = link_magic_consumption > kLastCostLevel ? kLastCostLevel : link_magic_consumption;
  uint8 cost = GameHook_MagicCost(kNoItemRow, spin[kSpin_MagicCosts + level]);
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
  button_b_frames = spin[kSpin_SwordFrames];
  step_counter_for_spin_attack = spin[kSpin_RestartStep];
  link_player_handler_state = kPlayerState_SpinAttacking;
  SetMarker((marker | kSpinMoving) & ~kSpinPressed);
  Ancilla_Sfx3_Near(kSpinSound);
  Spark();
  return true;
}
