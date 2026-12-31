/* @layer core-game-hooks @kind native */
// Which area or room the picture shows, one answer for every picture effect (shown_area.h).
#include "game_hooks_internal.h"
#include "shown_area.h"

enum {
  kModuleLoadFile = 0x05,
  kModuleStory = 0x14,
  kModuleTriforceRoom = 0x19,
  kModuleDungeon = 0x07,
  kModuleInterface = 0x0e,
  // The black circle that closes as Link leaves; the room is still the one he stands in.
  kModuleCircle = 0x0f,
  // The fall through a hole outdoors; the room below is loaded before Link lands in it.
  kModuleFall = 0x11,
  // Up to the step in which a circle closes around Link the room stays. Then the red screen takes its place.
  kModuleGameOver = 0x12,
  kGameOver_LastInPlace = 3,
  // Link holds his sword up beside the prize, or the player saves and quits: the room is still there.
  kModuleVictory_Pendant = 0x13,
  kModuleVictory_Crystal = 0x16,
  kModuleSaveAndQuit = 0x17,
  kInterfaceDungeonMap = 3,
  // The steps of the dungeon map: before the first the room fades out, after the last it fades in again.
  kMapStep_First = 1,
  kMapStep_Last = 7,
  kRoomTiles = 0x1000,
  kTileNumber = 0x3ff,
  kEmptyTile = 0x1ec,
};

static bool ShowsOwnScreen(uint8 module) {
  return module <= kModuleLoadFile || module == kModuleStory || module >= kModuleTriforceRoom;
}

int32 ShownArea(void) {
  return player_is_indoors || ShowsOwnScreen(main_module_index) ? -1 : overworld_area_index;
}

static bool PlaysInRoom(uint8 module) {
  return module == kModuleDungeon || module == kModuleInterface || module == kModuleCircle || module == kModuleFall
      || module == kModuleVictory_Pendant || module == kModuleVictory_Crystal || module == kModuleSaveAndQuit
      || (module == kModuleGameOver && submodule_index <= kGameOver_LastInPlace);
}

static bool ShowsDungeonMap(void) {
  return main_module_index == kModuleInterface && submodule_index == kInterfaceDungeonMap
      && overworld_map_state >= kMapStep_First && overworld_map_state <= kMapStep_Last;
}

// No room has an empty floor. Any other tile ends the search, so a real room costs a few steps.
static bool IsEmptied(void) {
  for (int i = 0; i < kRoomTiles; i++)
    if ((dung_bg2[i] & kTileNumber) != kEmptyTile) return false;
  return true;
}

int32 ShownRoom(void) {
  return player_is_indoors && PlaysInRoom(main_module_index) && !ShowsDungeonMap() && !IsEmptied() ? dungeon_room_index : -1;
}
