/* @layer core-game-hooks @kind native */
// A room seen from another corner than the game's camera. The hardware's map repeats every 512 pixels, so a view
// past the room's edge would show its other end. Both floors are laid out once, and what lies beyond them has no
// tiles: there the picture under this one shows, or black.
#include "../game_hooks_internal.h"
#include "fluid_state.h"

enum { kRoomTiles = 64, kScrollBlock = 1024, kTilePixels = 8 };

// The part of the room the game's camera may show, in tiles: a wall can divide a room into halves that are strange
// to each other. On the way from one half into the other both are there.
static void ShownPart(int room_x, int room_y, int *left, int *top, int *right, int *bottom) {
  int across = quadrant_fullsize_x >> 1, down = quadrant_fullsize_y >> 1;
  bool both = Fluid_IsWalkingIn();
  *left = both ? 0 : clampi((room_bounds_x.v[across] - room_x) / kTilePixels, 0, kRoomTiles);
  *right = both ? kRoomTiles : clampi((room_bounds_x.v[across + 2] - room_x + 256) / kTilePixels, *left, kRoomTiles);
  *top = both ? 0 : clampi((room_bounds_y.v[down] - room_y) / kTilePixels, 0, kRoomTiles);
  *bottom = both ? kRoomTiles : clampi((room_bounds_y.v[down + 2] - room_y + 240) / kTilePixels, *top, kRoomTiles);
}

typedef struct {
  RoomBounds x, y;
  uint8 across, down;
} RoomView;

static RoomView s_view;

void Fluid_NoteRoomView(void) {
  if (main_module_index != MODULE_DUNGEON || submodule_index != 0) return;
  s_view = (RoomView){ .x = room_bounds_x, .y = room_bounds_y, .across = quadrant_fullsize_x, .down = quadrant_fullsize_y };
}

void Fluid_RestoreRoomView(void) {
  room_bounds_x = s_view.x, room_bounds_y = s_view.y;
  quadrant_fullsize_x = s_view.across, quadrant_fullsize_y = s_view.down;
}

static bool Lay(BgLayer *bg, const uint16 *words, int room_x, int room_y) {
  if (!PpuEnsureWorldTilemap(bg)) return false;
  int left, top, right, bottom;
  ShownPart(room_x, room_y, &left, &top, &right, &bottom);
  memset(bg->world, 0, kRoomTiles * kRoomTiles * sizeof(uint16));
  for (int y = top; y < bottom; y++)
    memcpy(bg->world + y * kRoomTiles + left, words + y * kRoomTiles + left, (size_t)(right - left) * sizeof(uint16));
  bg->worldW = bg->worldH = kRoomTiles;
  bg->worldOffX = ((int)BG2HOFS_copy2 & ~(kScrollBlock - 1)) - room_x;
  bg->worldOffY = ((int)BG2VOFS_copy2 & ~(kScrollBlock - 1)) - room_y;
  bg->useWorld = true;
  return true;
}

bool Fluid_LayRoom(void) {
  int x = (dungeon_room_index & 15) << 9, y = (dungeon_room_index >> 4) << 9 & 0xffff;
  return Lay(&g_zenv.ppu->bgLayer[1], dung_bg2, x, y) && Lay(&g_zenv.ppu->bgLayer[0], dung_bg1, x, y);
}
