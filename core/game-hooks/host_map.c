/* @layer core-game-hooks @kind native */
// The map button inside a dungeon, for a HUD with a dungeon map of its own.
//
// The host's map is a page of its pause menu, so the button opens the pause menu instead of the game's
// map screen, and the host reads which button it was (WasmHostMapAsked) to open the right page. Nothing
// of the game's own map runs, so there is nothing to hold and nothing to put back.
//
// Gate: kFeatures2_HostMenu with the host's takeover (HostMenu_Holding), and the host's own wish below.
// With either one off the button does what the game does.
#include "gba_alttp_internal.h"
#include "game_hooks_internal.h"
#include "host_menu_hooks.h"

enum { kSubmodule_None = 0,
       kSubmodule_Menu = 1,
       kSubmodule_DungeonMap = 3 };

static bool g_wanted_map;

// Set while the pause menu is up because the map button opened it.
static bool g_opened_by_map;

static bool InsidePalace(void) {
  return GbaAlttpQuestOn() && GbaAlttp_IsBakedRoomActive();
}

// The call-site is the map button of Module07_00_PlayerControl. `has_map` is the game's own condition.
// Returns the submodule of the interface module to start, or 0 for nothing.
int GameHook_DungeonMapSubmodule(bool has_map) {
  g_opened_by_map = g_wanted_map && HostMenu_Holding() && (has_map || InsidePalace());
  if (g_opened_by_map) return kSubmodule_Menu;
  return has_map ? kSubmodule_DungeonMap : kSubmodule_None;
}

// GATE: HostMenu. Recorded whatever the gate says, like the takeover: the hook above asks the gate itself.
EMSCRIPTEN_KEEPALIVE
void WasmHostMapSetWanted(int on) {
  g_wanted_map = (on != 0);
}

// 1 while the pause menu that is up was opened by the map button.
EMSCRIPTEN_KEEPALIVE
int WasmHostMapAsked(void) {
  if (main_module_index != MODULE_MENU || submodule_index != kSubmodule_Menu) g_opened_by_map = false;
  return g_opened_by_map ? 1 : 0;
}
