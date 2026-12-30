/* @layer core-game-hooks @kind native */
// A change of place that begins on the frame another module has begun leaves that module with a step it does
// not have. The game then stops for good, on the cartridge too: the red potion with a door inside the room,
// any potion with the warp plate or with an edge that fades, the mirror on the frame of the last heart. Here
// the change waits. Link still stands at the door, plate or edge when the potion is done, and it begins then.
#include "dead_end_guard.h"
#include "area_graphics.h"
#include "src/features.h"
#include "src/variables.h"

enum { kModuleRoom = 7,
       kModuleMenu = 14,
       kStepRedPotion = 4 };

static bool GuardOn(void) {
  return (enhanced_features2 & kFeatures2_SkipDungeonUpdateAfterModuleExit) != 0;
}

// The room has two halves each way. From the far half towards the near one, or back, the room stays the same.
static bool DoorStaysInRoom(void) {
  if (link_x_page_movement_delta)
    return sign8(link_x_page_movement_delta) ? link_quadrant_x != 0 : link_quadrant_x == 0;
  if (link_y_page_movement_delta)
    return sign8(link_y_page_movement_delta) ? link_quadrant_y != 0 : link_quadrant_y == 0;
  return false;
}

bool GameHook_DoorWaitsForPotion(void) {
  if (!GuardOn() || main_module_index != kModuleMenu || submodule_index != kStepRedPotion || !DoorStaysInRoom())
    return false;
  link_x_coord = link_x_coord_safe_return_lo | link_x_coord_safe_return_hi << 8;
  link_y_coord = link_y_coord_safe_return_lo | link_y_coord_safe_return_hi << 8;
  link_x_page_movement_delta = link_y_page_movement_delta = 0;
  return true;
}

bool GameHook_RoomNoLongerPlays(void) {
  return GuardOn() && player_is_indoors && main_module_index != kModuleRoom;
}

bool GameHook_FadeWaitsForPotion(uint8 area) {
  if (!GuardOn() || main_module_index != kModuleMenu)
    return false;
  uint8 old = BYTE(overworld_screen_index), next = area | savegame_is_darkworld;
  if (!(old & 0x3f) || !(next & 0xbf))
    return true;
  BYTE(overworld_screen_index) = next;
  bool fades = GameHook_AreaNeedsFade();
  BYTE(overworld_screen_index) = old;
  return fades;
}
