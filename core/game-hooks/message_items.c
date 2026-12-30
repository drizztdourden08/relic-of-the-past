/* @layer core-game-hooks @kind native */
// The A button can open a message (a sign, a plaque), and the item button of the same frame then runs an
// item while the message module already owns the game. Two items switch the module a second time. The
// original has no check for it: a potion comes back to submodule 0 of the message module, which does
// nothing forever, and the mirror picks an entry past the end of the module's table. There is no play to
// keep, so the item waits and the message is read as usual. An item that would only buzz here (full
// hearts, no magic missing, no palace to leave) still does.
#include "game_hooks_internal.h"
#include "message_items.h"

enum {
  kModule_Message = 14,
  kBottle_Red = 3,
  kBottle_Green = 4,
  kBottle_Blue = 5,
  kMagic_Full = 128,
  kPalace_None = 0xff,
};

// The same switch as the other places where the game stops for good (dead_end_guard.c). Off, the item runs as
// on the cartridge.
static bool MessageIsOpen(void) {
  bool guarded = (enhanced_features2 & kFeatures2_SkipDungeonUpdateAfterModuleExit) != 0;
  return guarded && main_module_index == kModule_Message;
}

bool GameHook_PotionWaitsForMessage(uint8 content) {
  if (!MessageIsOpen())
    return false;
  bool hurt = link_health_capacity != link_health_current;
  bool drained = link_magic_power != kMagic_Full;
  if (content == kBottle_Blue)
    return hurt || drained;
  return content == kBottle_Red ? hurt : content == kBottle_Green && drained;
}

bool GameHook_MirrorWaitsForMessage(void) {
  return MessageIsOpen() && !(player_is_indoors && (uint8)cur_palace_index_x2 == kPalace_None);
}
