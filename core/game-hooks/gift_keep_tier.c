/* @layer core-game-hooks @kind native */
// A story gift never takes back a better item the cheat console gave.
//
// Every receipt writes its own tier over the slot (misc.c AncillaAdd_ItemReceipt), which is right
// while a tier can only come from the giver before it. The console hands tiers out in any order, so
// the giver that comes later in the story lowers them: Link's uncle puts the first sword and the
// first shield over better ones, the pedestal puts the Master Sword over the Tempered or the Golden
// one, a chest puts the Power Glove over the Titan's Mitts or the Bow over the Silver Arrows, and the
// stump's shovel takes the slot the flute sits in.
//
// So while the console's item category is on, the tiers held when a gift starts are put back over a
// lower one right after it, before any frame runs. The gift itself is untouched: its scene, its
// hold-up, its message and its save bits are the game's own. A grant that already carries its final
// item (the console, a delivery) says so through |assigned| and is never raised. A seed decides its
// own items and tiers, so nothing is kept while its tables are armed.
//
// The flute is kept without the console too, while the giver re-offers read the ledger
// (kFeatures5_GiverReoffer): the stump then offers his shovel to a Link who holds the flute, where
// the original only thanks him (story_events.c GameHook_StumpState).
#include "game_hooks_internal.h"
#include "cheat_inventory.h"

// link_sword_type while the smiths work: they have the sword, so there is no tier to keep.
#define SWORD_AT_THE_SMITHS 255

// The slot the shovel and the flute share: 1 the shovel, 2 the flute, 3 the flute the bird answers.
#define FLUTE_SLOT 12

static const uint8 kKeptSlots[] = {
  0,  // the bow, 1-2 with wooden arrows and 3-4 with silver ones
  FLUTE_SLOT,
  kCheatSlot_Gloves,
  kCheatSlot_Sword,
  kCheatSlot_Shield,
};

static uint8 g_held[countof(kKeptSlots)];
static bool g_armed;

static bool StoryGiftsAreTheGames(void) {
  return (enhanced_features3 & (kFeatures3_ItemOverrides | kFeatures3_NpcOverrides)) == 0;
}

void GiftKeepTier_Before(bool assigned) {
  bool console = CheatGate(kFeatures3_CheatItemGrant);
  bool stump = (enhanced_features5 & kFeatures5_GiverReoffer) != 0;
  g_armed = !assigned && (console || stump) && StoryGiftsAreTheGames();
  if (!g_armed) return;
  for (int i = 0; i < countof(kKeptSlots); i++) {
    uint8 held = *CheatInventory_Slot(kKeptSlots[i]);
    bool kept = console || kKeptSlots[i] == FLUTE_SLOT;
    g_held[i] = !kept || held == SWORD_AT_THE_SMITHS ? 0 : held;
  }
}

void GiftKeepTier_After(void) {
  if (!g_armed) return;
  g_armed = false;
  for (int i = 0; i < countof(kKeptSlots); i++) {
    uint8 *slot = CheatInventory_Slot(kKeptSlots[i]);
    if (*slot >= g_held[i]) continue;
    *slot = g_held[i];
    CheatInventory_AfterSlotWrite(kKeptSlots[i], g_held[i]);
  }
}
