/* @layer core-game-hooks @kind native */
// Designs for the rooms whose floor tiles rise and fly at the player (flying_tiles.c, flying_tiles_table.c,
// flying_tiles_place.c, flying_tiles_floor.c).
#ifndef FLYING_TILES_H
#define FLYING_TILES_H

#include "src/types.h"

// This feature's bit in the WRAM gate word kRam_Features2, the last one below the language graphics
// bits. GameHook_ParityMask strips it under Vanilla Safe.
enum { kFlyingTiles_Gate = 1u << 13 };

// The small tiles (8 pixels) of the floor of these rooms, counted from the quadrant's corner.
enum {
  kFloorLeft = 6,
  kFloorTop = 8,
  kFloorWide = 20,
  kFloorTall = 18,
};

// One drawing of a design in small tiles. |cells| holds a byte for each, row by row: 0 is floor, else
// the step it is pressed in (1 to |steps|) and in the top three bits how it looks: a quarter of the
// hollow (0 to 3, with its two outer edges) or its inside (4, no edge).
// |spots| holds the x and the y of each big tile that rises, |waits| its wait after the one before in
// steps of two frames.
typedef struct FlyingTileLayout {
  uint8 width, height, steps, count;
  const uint8 *cells, *spots, *waits;
} FlyingTileLayout;

// The small tile a layout's top left corner stands on.
typedef struct FlyingTilePlace {
  uint8 x, y;
} FlyingTilePlace;

// The table the host sent (flying_tiles_table.c): how many designs, the set of those the player may
// meet, and layout |index| of a design (the wide one, then the small one), NULL when it has none.
int FlyingTiles_Designs(void);
uint32 FlyingTiles_Allowed(void);
const FlyingTileLayout *FlyingTiles_Layout(int design, int index);

// The place of |layout| on the free floor of overlord |k|'s quadrant, the one nearest the middle where
// the least of it is blocked. False when too much of it is blocked everywhere.
bool FlyingTiles_FindPlace(int k, const FlyingTileLayout *layout, FlyingTilePlace *place);

// Whether the small tile |x|, |y| of overlord |k|'s quadrant is plain floor.
bool FlyingTiles_IsFloor(int k, int x, int y);

// Draws the hollow on that small tile, |look| as in a layout's cells, and whether a hollow is there.
void FlyingTiles_Press(int k, int x, int y, int look);
bool FlyingTiles_IsPressed(int k, int x, int y);

// Frame end (GameHook_ModuleFrameEnd): keeps the picture of the hollow's inside in video memory while
// the room shows it. The game loads its sheets anew behind the map and other screens.
void FlyingTiles_FrameEnd(void);

// Runs overlord |k| (overlord.c, Overlord14_TileRoom) for one frame. False: the vendored code runs.
bool GameHook_FlyingTiles(int k);

#endif  // FLYING_TILES_H
