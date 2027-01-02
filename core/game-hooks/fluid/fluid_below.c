/* @layer core-game-hooks @kind native */
// The floor below a room with holes. A copy falls through one by the game's own rules, and what it stands in then
// is what a hole shows.
#include "../game_hooks_internal.h"
#include "src/dungeon.h"
#include "src/player.h"
#include "fluid_sight.h"

enum { kHoleKind = 0x20,
       kRoomCells = 0x1000,
       kFallCap = 400,
       kSub_Fall = 7,
       kVisibleNot = 12,
       kAbove = 0x10 };

static int32 s_shift[2];
static bool s_whole;

bool Fluid_ShowsWholeRoom(void) { return s_whole; }

static bool HasHole(void) {
  return memchr(dung_bg2_attr_table, kHoleKind, kRoomCells) != NULL || memchr(dung_bg1_attr_table, kHoleKind, kRoomCells) != NULL;
}

// The room below this one, or -1 without a hole that leads on.
EMSCRIPTEN_KEEPALIVE
int WasmFluidRoomBelow(void) {
  if (!Fluid_On(kFluid_Stairs) || main_module_index != MODULE_DUNGEON || submodule_index != 0) return -1;
  if (Dungeon_IsPitThatHurtsPlayer() || !HasHole()) return -1;
  return (dungeon_room_index & 0xff00) | dung_hdr_travel_destinations[0];
}

// Brings this copy there, as the last step of a fall does (Link_FallIntoPit). True when it arrived.
EMSCRIPTEN_KEEPALIVE
int WasmFluidSleepBelow(void) {
  const uint16 x = link_x_coord, y = link_y_coord;
  Fluid_SleepOnTheWay(true);
  memset(sprite_state, 0, kFluid_Sprites);
  submodule_index = kSub_Fall, subsubmodule_index = 0;
  link_visibility_status = kVisibleNot;
  link_state_bits = link_picking_throw_state = link_grabbing_wall = 0;
  Dungeon_FlagRoomData_Quadrants();
  BYTE(dungeon_room_index_prev) = dungeon_room_index;
  BYTE(dungeon_room_index) = dung_hdr_travel_destinations[0];
  tiledetect_which_y_pos[0] = y;
  link_y_coord = y - (uint8)(y - BG2VOFS_copy2) - kAbove;
  HandleLayerOfDestination();
  for (int i = 0; i < kFallCap && submodule_index != 0; i++) ZeldaRunFrame(0);
  Fluid_SleepOnTheWay(false);
  if (main_module_index != MODULE_DUNGEON || submodule_index != 0) return 0;
  s_shift[0] = ((x - link_x_coord + 0x100) & 0x1ff) - 0x100, s_shift[1] = ((y - link_y_coord + 0x100) & 0x1ff) - 0x100;
  s_whole = true;
  Fluid_SleepAhead();
  return 1;
}

// Where the corner of the floor below lies in the room above, so that he lands on the spot he saw in the hole.
EMSCRIPTEN_KEEPALIVE
int WasmFluidBelowShift(void) { return (int)(uintptr_t)s_shift; }
