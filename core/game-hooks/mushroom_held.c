/* @layer core-game-hooks @kind native */
// The Mushroom held together with the Magic Powder. The game keeps both in one byte
// (link_item_mushroom: 1 Mushroom, 2 Powder), because its own order never lets them meet: the
// witch takes the Mushroom before the Powder exists. A seed can hand them over in either
// order, and then the second receipt loses the Mushroom: the Powder's write covers it, and a
// Mushroom found with the Powder in hand is not written at all (misc.c). The witch then never
// gets her Mushroom and what she gives for it cannot be collected.
//
// So one hook save byte (save_bytes.h SRM_MUSHROOM_BEHIND_POWDER) says a Mushroom sits behind
// the Powder. It means something only while the native byte reads Powder: a byte that reads
// Mushroom or empty is the whole answer by itself. The receipt sets or clears it, the witch
// reads it and takes the Mushroom out from behind the Powder, and the tracker's inventory
// export gives the same answer.
//
// Gate: GrantSeamOpen, the randomizer's substitution seams. With every seam down nothing here
// writes a byte and each hook hands the game's own expression back.
#include "game_hooks_internal.h"
#include "save_bytes.h"

#define RECEIVE_POWDER 0x0d
#define RECEIVE_MUSHROOM 0x29
#define SLOT_EMPTY 0
#define SLOT_MUSHROOM 1
#define SLOT_POWDER 2
#define MUSHROOM_BEHIND 1
#define POWDER_BEHIND 2

#define srm_mushroom_behind_powder (*(uint8 *)(g_ram + SRM_MUSHROOM_BEHIND_POWDER))

static bool BehindPowder(void) {
  return GrantSeamOpen() && link_item_mushroom == SLOT_POWDER && srm_mushroom_behind_powder == MUSHROOM_BEHIND;
}

static bool PowderBehind(void) {
  return GrantSeamOpen() && link_item_mushroom == SLOT_MUSHROOM && srm_mushroom_behind_powder == POWDER_BEHIND;
}

// misc.c's receipt, right before it applies |item| to its byte. A Mushroom or a Powder that
// arrives while the other one is held leaves the byte reading Powder (the Powder's own write,
// or the Mushroom's skipped one), so the Mushroom is recorded behind it. An arrival into an
// empty slot starts clean: whatever an older hand-over left recorded is dropped.
void GameHook_MushroomSlotReceipt(uint8 item) {
  if (item != RECEIVE_MUSHROOM && item != RECEIVE_POWDER) return;
  if (!GrantSeamOpen()) return;
  uint8 arriving = item == RECEIVE_MUSHROOM ? SLOT_MUSHROOM : SLOT_POWDER;
  uint8 held = link_item_mushroom;
  if (held == SLOT_EMPTY) {
    srm_mushroom_behind_powder = 0;
    return;
  }
  if (held == arriving) return;
  srm_mushroom_behind_powder = MUSHROOM_BEHIND;
  printf("[Randomizer] Mushroom slot: receipt 0x%02x with slot value %d held, Mushroom kept behind the Powder\n",
         item, held);
}

// Whether a Mushroom is held. |vanilla_held| is the caller's own link_item_mushroom == 1.
bool GameHook_MushroomHeld(bool vanilla_held) {
  return vanilla_held || BehindPowder();
}

bool GameHook_PowderHeld(void) {
  return link_item_mushroom == SLOT_POWDER || PowderBehind();
}

bool GameHook_ShowInPouch(int value) {
  if (link_item_mushroom == value) return true;
  if (value == SLOT_MUSHROOM && BehindPowder()) {
    srm_mushroom_behind_powder = POWDER_BEHIND;
    link_item_mushroom = SLOT_MUSHROOM;
    return true;
  }
  if (value != SLOT_POWDER || !PowderBehind()) return false;
  srm_mushroom_behind_powder = MUSHROOM_BEHIND;
  link_item_mushroom = SLOT_POWDER;
  return true;
}

// The witch takes the Mushroom: what the slot byte reads afterwards. The game writes 0; a
// Mushroom taken from behind the Powder leaves the Powder where it is.
uint8 GameHook_MushroomSlotAfterWitch(void) {
  bool behind = BehindPowder() || PowderBehind();
  if (GrantSeamOpen()) srm_mushroom_behind_powder = 0;
  if (!behind) return SLOT_EMPTY;
  printf("[Randomizer] Mushroom slot: the witch took the Mushroom, the Powder stays\n");
  return SLOT_POWDER;
}

// The cheat console wrote the slot byte itself (cheat_inventory.c): the value it set is the
// whole slot, so nothing stays recorded behind it.
void GameHook_MushroomSlotSetExactly(void) {
  if (GrantSeamOpen()) srm_mushroom_behind_powder = 0;
}
