/* @layer core-game-hooks @kind native */
// The map button, for a HUD with maps of its own.
//
// The host's map is a page of its pause menu, so the button opens the pause menu instead of the game's
// map screen, and the host reads which button it was (WasmHostMapAsked) to open the right page. Nothing
// of the game's own map runs, so there is nothing to hold and nothing to put back.
//
// Gate: kFeatures2_HostMenu with the host's takeover (HostMenu_Holding), and the host's own wish below, one
// for the dungeon map and one for the world map. With any of them off the button does what the game does.
#include "gba_alttp_internal.h"
#include "game_hooks_internal.h"
#include "host_menu_hooks.h"

enum { kSubmodule_None = 0,
       kSubmodule_Menu = 1,
       kSubmodule_DungeonMap = 3,
       kSubmodule_WorldMap = 7 };

// The first area that lies outside both worlds, such as the grove and the river's end.
enum { kFirstSpecialArea = 0x80 };

static bool g_wanted_dungeon;
static bool g_wanted_world;

// Set while the pause menu is up because the map button opened it.
static bool g_opened_by_map;

static bool InsidePalace(void) {
  return GbaAlttpQuestOn() && GbaAlttp_IsBakedRoomActive();
}

// The call-site is the map button of Module07_00_PlayerControl. `has_map` is the game's own condition.
// Returns the submodule of the interface module to start, or 0 for nothing.
int GameHook_DungeonMapSubmodule(bool has_map) {
  g_opened_by_map = g_wanted_dungeon && HostMenu_Holding() && (has_map || InsidePalace());
  if (g_opened_by_map) return kSubmodule_Menu;
  return has_map ? kSubmodule_DungeonMap : kSubmodule_None;
}

// The call-site is the map button of Module09_00_PlayerControl. A special area is on neither world map,
// so the game keeps its own answer there.
int GameHook_WorldMapSubmodule(void) {
  g_opened_by_map = g_wanted_world && HostMenu_Holding() && BYTE(overworld_screen_index) < kFirstSpecialArea;
  return g_opened_by_map ? kSubmodule_Menu : kSubmodule_WorldMap;
}

// GATE: HostMenu. Recorded whatever the gate says, like the takeover: the hooks above ask the gate themselves.
EMSCRIPTEN_KEEPALIVE
void WasmHostMapSetWanted(int dungeon, int world) {
  g_wanted_dungeon = (dungeon != 0);
  g_wanted_world = (world != 0);
}

// 1 while the pause menu that is up was opened by the map button.
EMSCRIPTEN_KEEPALIVE
int WasmHostMapAsked(void) {
  if (main_module_index != MODULE_MENU || submodule_index != kSubmodule_Menu) g_opened_by_map = false;
  return g_opened_by_map ? 1 : 0;
}
