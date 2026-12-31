/* @layer core-game-hooks @kind native */
// The handheld gives the Shovel and the Flute a byte each (ROM 0x0816e344: 0x352 and 0x34e). Here the
// two share the byte of the original, and shared_slots.c remembers the one that is not in hand.
//
// In normal play the Flute is dug up with the Shovel and the red boomerang is the blue one thrown into
// the fountain. So who has the second always had the first, and gets it back with the option.
#include "keep_both.h"
#include "handheld.h"

#include "game_hooks_internal.h"

enum {
  kFlute_Shovel = 1,
  kFlute_Asleep = 2,
  kFlute_Awake = 3,
  kPairs = kShared_BlueBoomerang | kShared_RedBoomerang | kShared_Shovel | kShared_Flute | kShared_FluteAwake,
};

static bool IsKept(void) {
  return Handheld(kHandheld_KeepBothItems) != 0;
}

bool SharedSlot_KeepsBoth(int hud_item) {
  if (GrantSeamOpen()) return true;
  return IsKept() && (hud_item == kHudItem_Boomerang || hud_item == kHudItem_Flute || hud_item == kHudItem_Shovel);
}

uint8 SharedSlots_WithKept(uint8 held) {
  if (GrantSeamOpen() || !IsKept()) return held;
  if (held & kShared_RedBoomerang) held |= kShared_BlueBoomerang;
  if (held & kShared_Flute) held |= kShared_Shovel;
  return held;
}

uint8 SharedSlots_ForHost(void) {
  if (GrantSeamOpen()) return GameHook_SharedSlotsHeld();
  return IsKept() ? GameHook_SharedSlotsHeld() & kPairs : 0;
}

uint8 GameHook_FluteOwned(void) {
  if (link_item_flute != kFlute_Shovel || !IsKept()) return link_item_flute;
  uint8 held = GameHook_SharedSlotsHeld();
  if (held & kShared_FluteAwake) return kFlute_Awake;
  return held & kShared_Flute ? kFlute_Asleep : link_item_flute;
}
