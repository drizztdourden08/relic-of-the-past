/* @layer core-game-hooks @kind native */
// The way through a door inside a building, and between the two halves of a large room. The game's own scroll runs
// between two pictures. What is left to show is what it does with the player: he walks through the wall and out of
// the doorway on the other side. He does so here at his own speed, with both rooms in the picture, while what
// lives in the new room still sleeps, as it does during the original's scroll.
#include "../game_hooks_internal.h"
#include "src/dungeon.h"
#include "src/player.h"
#include "src/player_oam.h"
#include "src/sprite.h"
#include "fluid_sight.h"

enum { kScrollHalf = 1,
       kScrollRoom = 2,
       kShutters = 5,
       kRoomCap = 400,
       kSlowest = 24,
       kStepShare = 3,
       kDashShare = 6,
       kInFront = 0x2000,
       kRoomPixels = 512,
       kLinkWidth = 16,
       kLinkHeight = 24 };

static int s_from_x, s_from_y, s_to_x, s_to_y, s_step, s_steps, s_view_x, s_view_y;
static bool s_in_wall;
static uint16 s_pad;
static uint8 s_door_tile, s_layer_changes;

// The controller that the live game or replay supplied to this frame.
void GameHook_FluidDoorPad(uint16 pad) {
  if (!Fluid_IsHidden() && !Fluid_IsSleeping()) s_pad = pad;
}

bool Fluid_RoomBegins(void) {
  return Fluid_On(kFluid_Rooms) && main_module_index == MODULE_DUNGEON && subsubmodule_index == 0
      && (submodule_index == kScrollHalf || submodule_index == kScrollRoom);
}

// Whether the wall he walks into stands before him. A wide way without a frame leaves him in sight.
static bool WallHides(int x, int y) {
  const int column = clampi((x & (kRoomPixels - 1)) + kLinkWidth / 2, 0, kRoomPixels - 1) >> 3, row = clampi((y & (kRoomPixels - 1)) + kLinkHeight / 2, 0, kRoomPixels - 1) >> 3;
  return ((dung_bg1[row * 64 + column] | dung_bg2[row * 64 + column]) & kInFront) != 0;
}

// Between two rooms only the old one's picture is there, and it knows nothing of what stands before him.
bool Fluid_IsInWall(void) {
  if (!s_in_wall || !Fluid_IsWalkingIn()) return false;
  const FluidRect room = Fluid_RoomRect(dungeon_room_index);
  return link_x_coord < room.x || link_y_coord < room.y || link_x_coord + kLinkWidth > room.x + room.w || link_y_coord + kLinkHeight > room.y + room.h;
}

static bool IsScrolling(void) {
  return main_module_index == MODULE_DUNGEON && (submodule_index == kScrollHalf || submodule_index == kScrollRoom);
}

// Runs the scroll. |shift|: how far the new room lies from where the old one stood in the world; a door that leads
// to a room elsewhere has one, all others none.
void Fluid_RunRoom(int *shift_x, int *shift_y) {
  int x = link_x_coord_prev, y = link_y_coord_prev;
  s_door_tile = link_tile_below, s_layer_changes = Fluid_DoorLayerChanges();
  Fluid_ViewPlace(&s_view_x, &s_view_y);
  s_in_wall = submodule_index == kScrollRoom && WallHides(x, y);
  for (int i = 0; i < kRoomCap && IsScrolling(); i++) ZeldaRunFrame(0);
  *shift_x = abs(link_x_coord - x) < 0x100 ? 0 : (link_x_coord & ~0x1ff) - (x & ~0x1ff);
  *shift_y = abs(link_y_coord - y) < 0x100 ? 0 : (link_y_coord & ~0x1ff) - (y & ~0x1ff);
  s_from_x = x + *shift_x, s_from_y = y + *shift_y, s_to_x = link_x_coord, s_to_y = link_y_coord;
  int way = FluidMax(abs(s_to_x - s_from_x), abs(s_to_y - s_from_y));
  s_step = 0;
  s_steps = FluidMax(1, way * 2 / kStepShare);
  s_view_x += *shift_x, s_view_y += *shift_y;
  link_x_coord = link_x_coord_prev = s_from_x;
  link_y_coord = link_y_coord_prev = s_from_y;
  Fluid_RedrawPlayer();
}

int Fluid_WalkedFrom(void) {
  const int x = s_to_x - s_from_x, y = s_to_y - s_from_y;
  if (abs(x) > abs(y)) return x > 0 ? kFluid_Left : kFluid_Right;
  return y > 0 ? kFluid_Up : kFluid_Down;
}

bool Fluid_IsWalkingIn(void) { return s_step < s_steps; }

static int Between(int from, int to, int part, int whole) { return from + (to - from) * part / whole; }

bool GameHook_FluidWalksIn(void) {
  if (Fluid_IsHidden() || Fluid_IsSleeping()) return false;
  if (Fluid_ClimbFrame()) return true;
  if (!Fluid_IsWalkingIn()) {
    if (Fluid_On(kFluid_Rooms) && submodule_index == 0 && is_standing_in_doorway)
      force_move_any_direction &= 0xf0;
    return false;
  }
  const int back = Fluid_WalkedFrom(), ahead = back ^ 1;
  const int walking = !!(s_pad & (0x80 >> ahead)) - !!(s_pad & (0x80 >> back));
  if (walking < 0 && s_step == 0) {
    // The room already loaded on the far side. Use its reciprocal door to
    // return, keeping the current visible position for the first return frame.
    link_x_coord_prev = link_x_coord, link_y_coord_prev = link_y_coord;
    // The native scroll starts from the trigger in HandleDoorTransitions.
    // Its landing routine replaces only the low coordinate byte, so starting
    // from the middle of the far room could land a whole quadrant away.
    link_x_coord = s_to_x, link_y_coord = s_to_y;
    if (back == kFluid_Right) link_x_coord = ((s_to_x + 128) & ~255) - 21 + 8;
    if (back == kFluid_Left) link_x_coord = ((s_to_x + 128) & ~255) + 7 - 8;
    if (back == kFluid_Down) link_y_coord = ((s_to_y + 128) & ~255) - 28 + 16;
    if (back == kFluid_Up) link_y_coord = ((s_to_y + 128) & ~255) + 17;
    link_direction = link_direction_last = 1 << back;
    link_tile_below = s_door_tile, room_transitioning_flags = s_layer_changes;
    submodule_index = subsubmodule_index = 0;
    s_steps = 0;
    Dungeon_HandleEdgeTransitionMovement(back);
    return true;
  }
  s_step += walking;
  link_x_coord_prev = link_x_coord, link_y_coord_prev = link_y_coord;
  uint8 frozen = flag_unk1, submodule = submodule_index;
  link_x_coord = (uint16)Between(s_from_x, s_to_x, s_step, s_steps);
  link_y_coord = (uint16)Between(s_from_y, s_to_y, s_step, s_steps);
  link_direction = link_direction_last = walking ? 1 << (walking > 0 ? ahead : back) : 0;
  if (walking) Link_HandleMovingAnimation_FullLongEntry();
  else link_animation_steps = 0;
  flag_unk1 = 1, submodule_index = 0;
  Sprite_Main();
  LinkOam_Main();
  flag_unk1 = frozen, submodule_index = submodule;
  Fluid_ViewGlide(s_view_x, s_view_y, (float)s_step / s_steps);
  return true;
}

void Fluid_RoomForget(void) { s_step = s_steps = 0; }
