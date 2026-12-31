/* @layer core-game-hooks @kind native */
// Which area the picture shows, one answer for every picture effect (shown_area.h).
#include "game_hooks_internal.h"
#include "shown_area.h"

enum {
  kModuleLoadFile = 0x05,
  kModuleStory = 0x14,
  kModuleTriforceRoom = 0x19,
};

static bool ShowsOwnScreen(uint8 module) {
  return module <= kModuleLoadFile || module == kModuleStory || module >= kModuleTriforceRoom;
}

int32 ShownArea(void) {
  return player_is_indoors || ShowsOwnScreen(main_module_index) ? -1 : overworld_area_index;
}
