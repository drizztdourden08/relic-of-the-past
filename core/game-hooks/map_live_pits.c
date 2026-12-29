/* @layer core-game-hooks @kind native */
// The pits of the room as it is now: a floor that fell and a hole that opened are in no save byte, only
// in the tile tables of the running room. One bit per tile, row by row, bit 0 first.
//
// Only a pit is told, never its absence. A tile that looks like a pit and carries the player would
// otherwise show here as ground, and the game never shows that.
#include "game_hooks_internal.h"

enum {
  kTile_Empty = 0x1c,
  kTile_Pit = 0x20,
  kRoomTiles = 0x1000,
};

static bool IsPit(int tile) {
  uint8 upper = dung_bg2_attr_table[tile];
  return upper == kTile_Pit || (upper == kTile_Empty && dung_bg1_attr_table[tile] == kTile_Pit);
}

// 0 while the gate is clear and outside of a room in play.
EMSCRIPTEN_KEEPALIVE
int WasmMapLivePits(void) {
  static uint8 bits[kRoomTiles / 8];
  if (!(enhanced_features2 & kFeatures2_MapMemory) || main_module_index != MODULE_DUNGEON || submodule_index != 0) return 0;
  memset(bits, 0, sizeof(bits));
  for (int i = 0; i < kRoomTiles; i++)
    if (IsPit(i)) bits[i >> 3] |= 1 << (i & 7);
  return (int)bits;
}
