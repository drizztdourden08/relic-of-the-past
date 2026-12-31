/* @layer core-game-hooks @kind native */
// The sword technique as an item a seed can put anywhere.
//
// It takes the road of a piece of the Triforce (foreign_item.c): Link holds it up with a picture of its
// own and the receipt pays nothing. What he gets is the bit in the save that says he knows it.
//
// It is an item only while a seed runs its tables and its option is on.
#include "technique_item.h"

#include "game_hooks_internal.h"
#include "handheld.h"
#include "minigames/seed_tables.h"
#include "sword_technique.h"

bool TechniqueItem_IsId(uint8 item) {
  return item == TECHNIQUE_ITEM_ID && (enhanced_features4 & kSeedTables_Gate) != 0 && Handheld(kHandheld_SwordTechnique) != 0;
}

bool TechniqueItem_IsRequested(uint8 item) {
  return item == TECHNIQUE_ITEM_ID && (g_wanted_gate_words[4] & kSeedTables_Gate) != 0;
}
