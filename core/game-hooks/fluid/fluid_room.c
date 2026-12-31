/* @layer core-game-hooks @kind native */
// The way through a door inside a building, and between the two halves of a large room. The game's own scroll runs
// between two pictures. What is left to show is what it does with the player: he walks through the wall and out of
// the doorway on the other side. He does so here at his own speed, with both rooms in the picture, while what
// lives in the new room still sleeps, as it does during the original's scroll.
#include "../game_hooks_internal.h"
#include "src/player.h"
#include "src/player_oam.h"
#include "src/sprite.h"
#include "fluid_state.h"

enum { kScrollHalf = 1, kScrollRoom = 2, kShutters = 5, kRoomCap = 400, kSlowest = 24, kStepShare = 3, kDashShare = 6 };

static int s_from_x, s_from_y, s_to_x, s_to_y, s_step, s_steps, s_view_x, s_view_y;

bool Fluid_RoomBegins(void) {
  return Fluid_On(kFluid_Rooms) && main_module_index == MODULE_DUNGEON && subsubmodule_index == 0
      && (submodule_index == kScrollHalf || submodule_index == kScrollRoom);
}

static bool IsScrolling(void) {
  return main_module_index == MODULE_DUNGEON && (submodule_index == kScrollHalf || submodule_index == kScrollRoom);
}

// Runs the scroll. |shift|: how far the new room lies from where the old one stood in the world; a door that leads
// to a room elsewhere has one, all others none.
void Fluid_RunRoom(int *shift_x, int *shift_y) {
  int x = link_x_coord_prev, y = link_y_coord_prev, room = dungeon_room_index;
  Fluid_ViewPlace(&s_view_x, &s_view_y);
  for (int i = 0; i < kRoomCap && IsScrolling(); i++) ZeldaRunFrame(0);
  (void)room;
  *shift_x = abs(link_x_coord - x) < 0x100 ? 0 : (link_x_coord & ~0x1ff) - (x & ~0x1ff);
  *shift_y = abs(link_y_coord - y) < 0x100 ? 0 : (link_y_coord & ~0x1ff) - (y & ~0x1ff);
  s_from_x = x + *shift_x, s_from_y = y + *shift_y, s_to_x = link_x_coord, s_to_y = link_y_coord;
  int way = FluidMax(abs(s_to_x - s_from_x), abs(s_to_y - s_from_y));
  s_step = 0;
  s_steps = FluidMax(1, way * 2 / kStepShare);
  s_view_x += *shift_x, s_view_y += *shift_y;
}

bool Fluid_IsWalkingIn(void) { return s_step < s_steps; }

static int Between(int from, int to, int part, int whole) { return from + (to - from) * part / whole; }

static float Eased(float t) { return t * t * (3 - 2 * t); }

// The view goes from where it stood to where the game's camera rests in the new room, while the player walks.
static void MoveView(void) {
  float t = Eased((float)s_step / s_steps);
  Fluid_ViewSet(s_view_x + (int)(((int)BG2HOFS_copy2 - s_view_x) * t), s_view_y + (int)(((int)BG2VOFS_copy2 - s_view_y) * t));
}

bool GameHook_FluidWalksIn(void) {
  if (!Fluid_IsWalkingIn() || Fluid_IsHidden() || Fluid_IsSleeping()) return false;
  s_step++;
  uint8 frozen = flag_unk1, submodule = submodule_index;
  link_x_coord = (uint16)Between(s_from_x, s_to_x, s_step, s_steps);
  link_y_coord = (uint16)Between(s_from_y, s_to_y, s_step, s_steps);
  Link_HandleMovingAnimation_FullLongEntry();
  flag_unk1 = 1, submodule_index = 0;
  Sprite_Main();
  LinkOam_Main();
  flag_unk1 = frozen, submodule_index = submodule;
  MoveView();
  return true;
}
