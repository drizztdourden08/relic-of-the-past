/* @layer core-game-hooks @kind native */
// Patterns for the rooms whose floor tiles rise and fly at the player (flying_tiles.c, flying_tiles_fit.c).
#ifndef FLYING_TILES_H
#define FLYING_TILES_H

#include "src/types.h"

// This feature's bit in the WRAM gate word kRam_Features2, between the language graphics bits (14, 15,
// 17, 18). GameHook_ParityMask strips it under Vanilla Safe.
enum { kFlyingTiles_Gate = 1u << 13 };

// One layout of a pattern: |count| floor cells of 16 pixels in the order they are drawn and rise, each
// as x | y << 4 from the layout's top left corner, then the wait of each one after the one before, in
// steps of two frames.
typedef struct FlyingTileLayout {
  uint8 count, width, height;
  const uint8 *cells, *waits;
} FlyingTileLayout;

// Where a layout stands in the room: the floor cell of its top left corner, and whether it is mirrored.
typedef struct FlyingTileSpot {
  uint8 x, y;
  bool mirrored;
} FlyingTileSpot;

// The floor cell of tile |i| at |spot|, counted from the quadrant's corner: x | y << 4.
uint8 FlyingTiles_CellAt(const FlyingTileLayout *layout, const FlyingTileSpot *spot, int i);

// Finds a place for |layout| near the middle of overlord |k|'s quadrant where every tile is plain floor
// and none is under the player. False when the room has none.
bool FlyingTiles_FindSpot(int k, const FlyingTileLayout *layout, FlyingTileSpot *spot);

// Runs overlord |k| (overlord.c, Overlord14_TileRoom) for one frame. False: the vendored code runs.
bool GameHook_FlyingTiles(int k);

#endif  // FLYING_TILES_H
