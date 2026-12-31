/* @layer core-game-hooks @kind native */
// What the drawn way to a check asks the core: where he may walk right now, and which pixels of the
// ground lie under a roof or a tree top.
//
// Its own switch, apart from the developer tools, so it also works where those are locked off. It only
// reads: the walk field moves a copy of him and puts everything back, and no byte of the game changes
// with the switch on or off. Off, every export answers 0.
#include "game_hooks_internal.h"
#include "dev_teleport.h"
#include "dev_walk.h"
#include "path_view.h"
#include "handheld/world.h"
#include <stdlib.h>

enum { kSaveBlock = 0xf000,
       kSaveBytes = 0x500,
       kRooms = 0x128,
       kTile = 8,
       kHead = 4,
       kMaxSide = 1024,
       kRoomTiles = 64,
       kMapBlocks = 64,
       kHudRows = 8,
       kHudCols = 32,
       kTileWords = 16,
       kGroundTiles = 0x2000,
       kFlipX = 0x4000,
       kFlipY = 0x8000,
       kOverHim = 0x2000,
       kRoomObjects = 16,
       kFirstOtherObject = 0x10,
       kPushedBlock = 0xffff,
       kTilePosition = 0x3fff };

static bool g_path_view_on;
static uint8 *g_cover;

EMSCRIPTEN_KEEPALIVE
void WasmSetPathView(int on) { g_path_view_on = on != 0; }

bool PathView_IsOn(void) { return g_path_view_on; }

EMSCRIPTEN_KEEPALIVE
int WasmPathWalkField(void) { return g_path_view_on ? (int)(uintptr_t)DevWalkField_Build() : 0; }

EMSCRIPTEN_KEEPALIVE
int WasmPathWalkGrid(void) { return g_path_view_on ? (int)(uintptr_t)DevWalkGrid_Bytes() : 0; }

// A copy of the save block of the file in play as it stands right now: opened doors, event bits, keys.
// The doors opened in the room he stands in are only written back when he leaves it, so they are added.
EMSCRIPTEN_KEEPALIVE
int WasmPathSave(void) {
  static uint8 save[kSaveBytes];
  if (!g_path_view_on) return 0;
  memcpy(save, &g_ram[kSaveBlock], kSaveBytes);
  if (player_is_indoors && dungeon_room_index < kRooms) save[dungeon_room_index * 2 + 1] |= dung_door_opened >> 8 & 0xf0;
  return (int)(uintptr_t)save;
}

// The outdoor position he goes back to when he leaves the house he stands in: area, x, y.
EMSCRIPTEN_KEEPALIVE
int WasmPathCameFrom(void) {
  static uint16 from[3];
  if (!g_path_view_on) return 0;
  from[0] = overworld_area_index_exit;
  from[1] = link_x_coord_exit;
  from[2] = link_y_coord_exit;
  return (int)(uintptr_t)from;
}

// How he walks right now: 1 as a rabbit, 2 as Link. Without the pearl the second is possible in the
// Dark World as well, and only the game knows it.
EMSCRIPTEN_KEEPALIVE
int WasmPathForm(void) {
  if (!g_path_view_on) return 0;
  return link_is_bunny_mirror ? 1 : 2;
}

// Where the bird takes him, a word for each world he may stand in: the Light World, then the Dark World
// (OpenWorld_BirdPlacesFrom). The third says whether a rabbit may call it, the fourth whether the bird of
// the Light World knows the ninth place.
EMSCRIPTEN_KEEPALIVE
int WasmPathBird(void) {
  static uint16 bird[4];
  if (!g_path_view_on) return 0;
  bird[0] = OpenWorld_BirdPlacesFrom(false);
  bird[1] = OpenWorld_BirdPlacesFrom(true);
  bird[2] = Flight_HearsRabbit();
  bird[3] = NinthLanding_Open();
  return (int)(uintptr_t)bird;
}

static bool IsPushBlock(int object) {
  uint16 state = dung_replacement_tile_state[object];
  return dung_object_tilemap_pos[object] && (state < kFirstOtherObject || state == kPushedBlock);
}

static bool HolesTurned(void) {
  static const uint8 kTurned[] = {2, 4, 7, 9, 11, 13, 15, 17};
  for (size_t i = 0; i < sizeof(kTurned); i++)
    if (dung_overlay_to_load == kTurned[i]) return true;
  return false;
}

// What he changed in the room he stands in since he entered it: 1 when a star tile turned the holes,
// how many push blocks there are, then the tile each of them lies on.
EMSCRIPTEN_KEEPALIVE
int WasmPathLayout(void) {
  static uint16 layout[2 + kRoomObjects];
  if (!g_path_view_on || !player_is_indoors) return 0;
  layout[0] = HolesTurned();
  layout[1] = 0;
  for (int i = 0; i < kRoomObjects; i++)
    if (IsPushBlock(i)) layout[2 + layout[1]++] = (dung_object_tilemap_pos[i] & kTilePosition) >> 1;
  return (int)(uintptr_t)layout;
}

static uint8 *RowOf(int tile_row, int tile_col, int y, int width) {
  return g_cover + kHead + (tile_row * kTile + y) * width + tile_col * kTile;
}

static void CoverTile(uint16 word, int tile_row, int tile_col, int width) {
  if (!(word & kOverHim)) return;
  const uint16 *tile = &g_zenv.ppu->vram[kGroundTiles + (word & 0x3ff) * kTileWords];
  for (int y = 0; y < kTile; y++) {
    int line = word & kFlipY ? kTile - 1 - y : y;
    uint8 used = tile[line] | tile[line] >> 8 | tile[line + kTile] | tile[line + kTile] >> 8;
    uint8 *out = RowOf(tile_row, tile_col, y, width);
    for (int x = 0; x < kTile; x++)
      if (used >> (word & kFlipX ? x : kTile - 1 - x) & 1) out[x] = 255;
  }
}

static void CoverRoom(void) {
  for (int at = 0; at < kRoomTiles * kRoomTiles; at++) {
    CoverTile(dung_bg2[at], at / kRoomTiles, at % kRoomTiles, kRoomTiles * kTile);
    CoverTile(dung_bg1[at], at / kRoomTiles, at % kRoomTiles, kRoomTiles * kTile);
  }
}

static void CoverArea(int side) {
  const uint16 *map8 = GetMap16toMap8Table();
  int tiles = side / kTile;
  for (int row = 0; row < tiles; row++) {
    for (int col = 0; col < tiles; col++) {
      const uint16 *block = map8 + dung_bg2[(row >> 1) * kMapBlocks + (col >> 1)] * 4;
      CoverTile(block[(row & 1) * 2 + (col & 1)], row, col, side);
    }
  }
}

// The pixels the game's own status bar draws on, one byte each, so the way stays under it.
EMSCRIPTEN_KEEPALIVE
int WasmPathHud(void) {
  static uint8 hud[kHudRows * kTile * kHudCols * kTile];
  if (!g_path_view_on) return 0;
  const BgLayer *bar = &g_zenv.ppu->bgLayer[2];
  memset(hud, 0, sizeof(hud));
  for (int at = 0; at < kHudRows * kHudCols; at++) {
    uint16 word = g_zenv.ppu->vram[bar->tilemapAdr + at];
    const uint16 *tile = &g_zenv.ppu->vram[bar->tileAdr + (word & 0x3ff) * kTile];
    for (int y = 0; y < kTile; y++) {
      uint16 line = tile[word & kFlipY ? kTile - 1 - y : y];
      uint8 used = line | line >> 8;
      uint8 *out = &hud[(at / kHudCols * kTile + y) * kHudCols * kTile + at % kHudCols * kTile];
      for (int x = 0; x < kTile; x++)
        if (used >> (word & kFlipX ? x : kTile - 1 - x) & 1) out[x] = 255;
    }
  }
  return (int)(uintptr_t)hud;
}

// The covered pixels of the loaded place: its side as a word, two bytes free, then a byte per pixel.
EMSCRIPTEN_KEEPALIVE
int WasmPathCover(void) {
  if (!g_path_view_on || DevTeleport_PlayState() == kDevTp_NoGame) return 0;
  if (!g_cover) g_cover = malloc(kHead + kMaxSide * kMaxSide);
  if (!g_cover) return 0;
  DevArea area = DevTeleport_Area();
  int side = player_is_indoors ? kRoomTiles * kTile : clampi(area.w, kTile, kMaxSide);
  memset(g_cover, 0, kHead + side * side);
  g_cover[0] = side & 0xff;
  g_cover[1] = side >> 8;
  if (player_is_indoors) CoverRoom();
  else CoverArea(side);
  return (int)(uintptr_t)g_cover;
}
