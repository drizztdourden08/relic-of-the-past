/* @layer core-game-hooks @kind native */
// A door between the land and a room. The game's own way through it closes a black circle, loads, and opens the
// circle again. Here all of that runs between two pictures, and the new place opens around the player while he
// walks on (fluid_cover.c).
#include "../game_hooks_internal.h"
#include "fluid_state.h"

enum { kDoorCap = 900, kOpenFrames = 22, kToRoom = 6, kToLand = 8, kFeetY = 16 };

bool Fluid_DoorBegins(void) {
  return Fluid_On(kFluid_Doors) && main_module_index == MODULE_SPOTLIGHT_CLOSE && submodule_index == 0
      && (saved_module_for_menu == kToRoom || saved_module_for_menu == kToLand);
}

static bool IsThrough(void) {
  return submodule_index == 0 && (main_module_index == MODULE_DUNGEON || main_module_index == MODULE_OVERWORLD);
}

// Runs the whole way through the door. False when it ended in something else than play, a text for example; the
// picture then shows it as it is.
bool Fluid_RunDoor(int *shift_x, int *shift_y) {
  int x = link_x_coord, y = link_y_coord;
  for (int i = 0; i < kDoorCap && !IsThrough(); i++) ZeldaRunFrame(0);
  if (!IsThrough()) return false;
  *shift_x = link_x_coord - x, *shift_y = link_y_coord - y;
  Fluid_CoverStart(&(FluidCover){ .x = link_x_coord + kFluid_FeetX, .y = link_y_coord + kFeetY, .frames = kOpenFrames });
  return true;
}
