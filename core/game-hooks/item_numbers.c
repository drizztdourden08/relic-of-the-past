/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "item_numbers.h"
#include "handheld/menus.h"
#include "src/hud.h"

// ─── The number of the chosen item ───
// hud_cur_item means two things. In the game's own numbering 16 is "the bottles", with the bottle picked
// by link_item_bottle_index, and the shovel and the flute share 13. With the host menu on, 16 is the
// shovel and 21 to 24 are the four bottles. The number itself does not say which. The L/R item switch
// changes nothing here. The game's own menu splits its cells the same way under Bottles One by One
// (handheld/bottles_apart.c).
//
// A save state carries the gate words of the session that wrote it. So the words in WRAM always describe
// the number beside them, and a change of the words is the one moment to translate it: a new HUD style and
// a state from another style both pass here. Without a change nothing is written.
//
// The writes are recorded like the gate words, so a replay shows the same item on the same frame.

enum {
  kBottles = 4,
  kFluteSlot_Shovel = 1,
  kRam_ChosenItem = 0x202,
  kRam_CurrentItemY = 0x303,
  kRam_BottleIndex = 0xF34F,
};

bool ItemNumbers_Split(void) {
  return HostMenu_Allowed() || GameHook_BottlesApart();
}

// The bottle the shared number stands for, 1 to 4, or 0 with no bottle at all.
static uint8 PickedBottle(void) {
  uint8 picked = link_item_bottle_index;
  if (picked >= 1 && picked <= kBottles && link_bottle_info[picked - 1])
    return picked;
  for (uint8 i = 0; i < kBottles; i++) {
    if (link_bottle_info[i])
      return i + 1;
  }
  return 0;
}

static uint8 ToSplit(uint8 item) {
  if (item == kHudItem_BottleOld) {
    uint8 bottle = PickedBottle();
    return bottle ? kHudItem_Bottle1 + bottle - 1 : item;
  }
  if (item == kHudItem_Flute && link_item_flute == kFluteSlot_Shovel)
    return kHudItem_Shovel;
  return item;
}

static uint8 ToShared(uint8 item) {
  if (item >= kHudItem_Bottle1)
    return kHudItem_BottleOld;
  return item == kHudItem_Shovel ? kHudItem_Flute : item;
}

void ItemNumbers_Follow(bool was_split) {
  bool split = ItemNumbers_Split();
  uint8 before = hud_cur_item;
  // A bottle's own number has no row in the game's 21 entry table, so it never stays behind there.
  bool out_of_range = !split && before >= kHudItem_Bottle1;
  if (split == was_split && !out_of_range)
    return;

  uint8 item = split ? ToSplit(before) : ToShared(before);
  if (item == before)
    return;
  uint8 bottle_number = split ? item : before;
  if (bottle_number >= kHudItem_Bottle1)
    ZeldaWriteCheatByte(kRam_BottleIndex, bottle_number - kHudItem_Bottle1 + 1);
  ZeldaWriteCheatByte(kRam_ChosenItem, item);
  ZeldaWriteCheatByte(kRam_CurrentItemY, Hud_LookupInventoryItem(item));
  flag_update_hud_in_nmi++;
}
