/* @layer core-game-hooks @kind native */
// The field of the race (area 0x28) as a maze of the seed (kSeedTables_Gate).
//
// The host makes the maze and sends the 16 px tiles that differ from the original area. The game reads
// the picture and the collision of an outdoor area from one map, so writing a tile changes both. Every
// load of an area ends in Overworld_HandleOverlaysAndBombDoors, which is the one place they go in.
//
// Everything here is session state the host arms again from the seed. A save state carries the map of
// the area it was made in, so no save byte and no save state field is needed. With the bit clear or no
// tile armed, each function gives the vendored value back.
#include "game_hooks_internal.h"
#include <stdlib.h>
#include "seed_tables.h"
#include "maze_field.h"

enum {
  kRowTiles = 64,
  kAreaTiles = 32,
  kMaxTiles = kAreaTiles * kAreaTiles,
  kMaxFinds = 64,
  kMaxMoves = 8,
  kOwnTiles = 2,
  kTileWords = 4,
  kOwnTileMark = 0xfff0,
  kEntryBytes = 4,
  kMoveBytes = 5,
};

typedef struct {
  uint16 pos, value;
} MazeEntry;

typedef struct {
  uint8 type, from_x, from_y, to_x, to_y;
} MazeMove;

static MazeEntry g_tiles[kMaxTiles], g_finds[kMaxFinds];
static MazeMove g_moves[kMaxMoves];
static int g_tile_count, g_find_count, g_move_count;
static uint16 *g_table;
static uint32 g_table_tiles;

// The foot of the brown side cliff on the dark one, which no area of the game has: each quarter is the
// same quarter of one of the game's own tiles. The host names them kOwnTileMark and the next number,
// because their place in the table depends on how many tiles the assets hold.
static const uint16 kOwnTileQuarters[kOwnTiles][kTileWords] = {
  {0x15e, 0x1ed, 0x15e, 0x15e},
  {0x16a, 0x16a, 0x1d5, 0x1d5},
};

bool MazeField_On(void) {
  return (enhanced_features4 & kSeedTables_Gate) != 0 && g_tile_count > 0;
}

bool MazeField_Here(void) {
  return MazeField_On() && !player_is_indoors && overworld_screen_index == kMaze_Area;
}

static int ReadEntries(const uint8 *bytes, int len, MazeEntry *out, int cap) {
  if (bytes == NULL || len < 0 || len % kEntryBytes != 0 || len / kEntryBytes > cap) return -1;
  for (int i = 0; i < len / kEntryBytes; i++) {
    const uint8 *b = bytes + i * kEntryBytes;
    out[i] = (MazeEntry){(uint16)(b[0] | b[1] << 8), (uint16)(b[2] | b[3] << 8)};
    if (out[i].pos / kRowTiles >= kAreaTiles || out[i].pos % kRowTiles >= kAreaTiles) return -1;
  }
  return len / kEntryBytes;
}

EMSCRIPTEN_KEEPALIVE
void WasmClearMazeField(void) {
  g_tile_count = g_find_count = g_move_count = 0;
  free(g_table);
  g_table = NULL;
}

// Four bytes per tile, low byte first: its place (row times 64 plus column), then the 16 px tile.
// Returns 1 when the list was taken; a bad list leaves the original field.
EMSCRIPTEN_KEEPALIVE
int WasmSetMazeTiles(const uint8 *bytes, int len) {
  int count = ReadEntries(bytes, len, g_tiles, kMaxTiles);
  g_tile_count = count > 0 ? count : 0;
  return count > 0;
}

// The same shape, with a kind of the game's own list of hidden things in place of the tile.
EMSCRIPTEN_KEEPALIVE
int WasmSetMazeFinds(const uint8 *bytes, int len) {
  int count = ReadEntries(bytes, len, g_finds, kMaxFinds);
  g_find_count = count > 0 ? count : 0;
  return count >= 0;
}

// Five bytes per sprite: its type, its place in the area's own list, its new place, in 16 px tiles.
EMSCRIPTEN_KEEPALIVE
int WasmSetMazeMoves(const uint8 *bytes, int len) {
  bool valid = bytes != NULL && len >= 0 && len % kMoveBytes == 0 && len / kMoveBytes <= kMaxMoves;
  g_move_count = valid ? len / kMoveBytes : 0;
  if (valid) memcpy(g_moves, bytes, (size_t)len);
  return valid;
}

const uint16 *GameHook_Map16Table(const uint16 *vendored, uint32 bytes) {
  if (!MazeField_On()) return vendored;
  if (g_table == NULL) {
    g_table = malloc(bytes + kOwnTiles * kTileWords * sizeof(uint16));
    if (g_table == NULL) return vendored;
    memcpy(g_table, vendored, bytes);
    g_table_tiles = bytes / (kTileWords * sizeof(uint16));
    for (int i = 0; i < kOwnTiles * kTileWords; i++) {
      int quarter = i % kTileWords;
      g_table[g_table_tiles * kTileWords + i] = vendored[kOwnTileQuarters[i / kTileWords][quarter] * kTileWords + quarter];
    }
  }
  return g_table;
}

int GameHook_Map16Count(uint32 bytes) {
  bool enlarged = MazeField_On() && g_table != NULL;
  return (int)(enlarged ? g_table_tiles + kOwnTiles : bytes / (kTileWords * sizeof(uint16)));
}

static uint16 TileOf(uint16 value) {
  return value >= kOwnTileMark && value < kOwnTileMark + kOwnTiles ? (uint16)(g_table_tiles + value - kOwnTileMark) : value;
}

void GameHook_MazeFieldApply(uint16 *map16, int screen) {
  if (!MazeField_On() || screen != kMaze_Area) return;
  GetMap16toMap8Table();
  for (int i = 0; i < g_tile_count; i++) map16[g_tiles[i].pos] = TileOf(g_tiles[i].value);
}

void GameHook_MazeSpritePlace(uint8 type, uint8 *x, uint8 *y) {
  if (!MazeField_On() || overworld_area_index != kMaze_Area) return;
  for (int i = 0; i < g_move_count; i++) {
    const MazeMove *move = &g_moves[i];
    if (move->type != type || move->from_x != *x || move->from_y != *y) continue;
    *x = move->to_x & (kAreaTiles - 1);
    *y = move->to_y & (kAreaTiles - 1);
    return;
  }
}

int GameHook_MazeSecret(uint16 pos) {
  if (!MazeField_Here()) return -1;
  for (int i = 0; i < g_find_count; i++)
    if (g_finds[i].pos * 2 == pos) return g_finds[i].value;
  return 0;
}
