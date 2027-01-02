/* @layer core-game-hooks @kind native */
/**
 * The sword technique: the longer charge, the turns that are bought and their price.
 *
 * The sword goes on charging past the spin attack's count up to a second chime. A spin released
 * after that chime takes the sword button again while it turns. A press buys one more turn for
 * magic when the turn ends, and during bought turns Link moves (sword_technique_move.c). A turn
 * that is not paid for, or a slowed walk, ends it.
 *
 * What a spin under way is doing stands in the free bits of SRM_RIDDLES. Every charged spin
 * writes them anew when the sword is let go, so what a file kept of them is never read.
 */
#include "sword_technique.h"
#include "sword_technique_internal.h"

#include "game_hooks.h"
#include "handheld.h"
#include "save_bytes.h"
#include "src/ancilla.h"
#include "src/misc.h"
#include "src/player.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"

enum {
  // Bits of SRM_RIDDLES.
  kLearnedBit = 0x10,
  kSpinMoving = 0x20,
  kSpinPressed = 0x40,
  kSpinCharged = 0x80,
  kSpinBits = kSpinMoving | kSpinPressed | kSpinCharged,
  // Counts and ids of the base game this technique builds on.
  kBaseChargeTop = 64,
  kChimeSound = 55,
  kNoMagicSound = 60,
  kSpinSound = 35,
  kSparkType = 0x2b,
  kSparkSlots = 10,
  kSparkFreeSlots = 5,
  kMasterSword = 2,
  kSwordAway = 0xff,
  kNoItemRow = 0xff,
};

/* The price of a turn, by how sparing Link is with magic. The handheld version's table ends with a 0,
   which it never reaches in play. Here quarter magic exists, and a spin without a price has no end. */
static const uint8 kMagicCosts[] = {2, 2, 1};

bool SwordTechnique_IsKnown(void) {
  switch (Handheld(kHandheld_SwordTechnique)) {
    case kTechnique_Learned: return (g_ram[SRM_RIDDLES] & kLearnedBit) != 0;
    case kTechnique_MasterSword: return link_sword_type >= kMasterSword && link_sword_type != kSwordAway;
    case kTechnique_FromStart: return true;
    default: return false;
  }
}

void SwordTechnique_Learn(void) {
  g_ram[SRM_RIDDLES] |= kLearnedBit;
}

static uint8 Marker(void) {
  return g_ram[SRM_RIDDLES] & kSpinBits;
}

static void SetMarker(uint8 marker) {
  g_ram[SRM_RIDDLES] = (uint8)((g_ram[SRM_RIDDLES] & ~kSpinBits) | marker);
}

void SwordTechnique_Charge(void) {
  if (!SwordTechnique_IsKnown() || link_spin_attack_step_counter < kBaseChargeTop)
    return;
  if (link_spin_attack_step_counter <= kTurn_ClimbLast) {
    link_spin_attack_step_counter++;
    return;
  }
  if (link_spin_attack_step_counter == kTurn_ChimeCount) {
    Ancilla_Sfx2_Near(kChimeSound);
    link_spin_attack_step_counter++;
  }
  if ((frame_counter & kTurn_SparkleMask) == 0)
    AncillaAdd_ChargedSpinAttackSparkle();
}

void SwordTechnique_Release(void) {
  if (!SwordTechnique_IsKnown())
    return;
  SetMarker(link_spin_attack_step_counter > kTurn_ReleaseAbove ? kSpinCharged : 0);
}

void SwordTechnique_Stop(void) {
  if (SwordTechnique_IsKnown())
    SetMarker(0);
}

static void TakePress(void) {
  uint8 marker = Marker();
  bool in_window =
    step_counter_for_spin_attack >= kTurn_FirstStep && step_counter_for_spin_attack <= kTurn_LastStep;
  if ((marker & kSpinCharged) && (filtered_joypad_H & kJoypadH_B) && in_window)
    SetMarker(marker | kSpinPressed);
}

bool SwordTechnique_Move(void) {
  if (!SwordTechnique_IsKnown())
    return false;
  if (!(Marker() & kSpinMoving)) {
    TakePress();
    return false;
  }
  TechniqueMove_Steer();
  Link_HandleDiagonalCollision();
  TechniqueMove_SetVelocity();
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
  TakePress();
  return true;
}

static bool PayForTurn(void) {
  int level = IntMin(link_magic_consumption, countof(kMagicCosts) - 1);
  uint8 cost = GameHook_MagicCost(kNoItemRow, kMagicCosts[level]);
  if (cost == 0)
    return true;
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

bool SwordTechnique_Again(void) {
  if (!SwordTechnique_IsKnown())
    return false;
  uint8 marker = Marker();
  if (!(marker & kSpinPressed) || !PayForTurn()) {
    SetMarker(0);
    return false;
  }
  link_cant_change_direction &= ~1;
  if (link_player_handler_state != kPlayerState_SpinAttackMotion)
    button_mask_b_y = 0;
  button_b_frames = kTurn_SwordFrames;
  step_counter_for_spin_attack = kTurn_RestartStep;
  link_player_handler_state = kPlayerState_SpinAttacking;
  SetMarker((marker | kSpinMoving) & ~kSpinPressed);
  Ancilla_Sfx3_Near(kSpinSound);
  Spark();
  return true;
}
