/* @layer core-game-hooks @kind native */
// The A button can open a message (a sign, a plaque), and the item button of the same frame then runs an
// item while the message module already owns the game. Three items switch the module a second time. The
// original has no check for it: a potion and the prayer come back to submodule 0 of the message module,
// which does nothing forever, and the mirror picks an entry past the end of the module's table. There is
// no play to keep, so the item waits and the message is read as usual. An item that would only buzz here
// (full hearts, no magic missing, no palace to leave) still does.
#include "game_hooks_internal.h"

enum {
  kModule_Message = 14,
  kBottle_Red = 3,
  kBottle_Green = 4,
  kBottle_Blue = 5,
  kMagic_Full = 128,
  kPalace_None = 0xff,
};

static bool MessageIsOpen(void) {
  return main_module_index == kModule_Message;
}

bool GameHook_PotionWaitsForMessage(uint8 content) {
  if (!MessageIsOpen())
    return false;
  bool hurt = link_health_capacity != link_health_current;
  bool drained = link_magic_power != kMagic_Full;
  return content == kBottle_Red && hurt || content == kBottle_Green && drained ||
      content == kBottle_Blue && (hurt || drained);
}

bool GameHook_MirrorWaitsForMessage(void) {
  return MessageIsOpen() && !(player_is_indoors && (uint8)cur_palace_index_x2 == kPalace_None);
}

bool GameHook_PrayerWaitsForMessage(void) {
  return MessageIsOpen();
}
