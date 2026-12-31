/* @layer core-game-hooks @kind native */
// A new magic item fills the Magic Meter, so it can be tried at once. The handheld does it while the
// item is handed over (ROM 0x080ac96a), for these items, and the Master Sword fills the hearts as well.
// The Bow brings ten arrows there (0x080ac9b4). A bow of a seed that shoots Rupees has no arrows to count.
#include "new_items.h"
#include "handheld.h"

#include "game_hooks_internal.h"
#include "src/features.h"
#include "src/hud.h"
#include "src/variables.h"

enum {
  kReceive_MasterSword = 0x01,
  kReceive_FireRod = 0x07,
  kReceive_IceRod = 0x08,
  kReceive_Bow = 0x0b,
  kReceive_Lamp = 0x12,
  kReceive_CaneOfSomaria = 0x15,
  kReceive_CaneOfByrna = 0x18,
  kReceive_Cape = 0x19,
  kArrowsWithBow = 10,
};

static bool UsesMagic(uint8 item) {
  switch (item) {
    case kReceive_MasterSword:
    case kReceive_FireRod:
    case kReceive_IceRod:
    case kReceive_Lamp:
    case kReceive_CaneOfSomaria:
    case kReceive_CaneOfByrna:
    case kReceive_Cape: return true;
    default: return false;
  }
}

void GameHook_NewItemFills(uint8 item) {
  if (item == kReceive_Bow && Handheld(kHandheld_BowBringsArrows) && !GameHook_RetroBowActive())
    link_arrow_filler = kArrowsWithBow;
  if (!Handheld(kHandheld_NewItemFillsMagic) || !UsesMagic(item))
    return;
  Hud_RefillMagicPower();
  if (item == kReceive_MasterSword) Hud_RefillHealth();
}
