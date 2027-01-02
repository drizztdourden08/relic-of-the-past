/* @layer core-game-hooks @kind native */
// Corrected environment sprites. The game has one tile per place, so where a tree stands on a cliff the tile shows
// the tree and nothing of the cliff: its edge ends in a straight line at the trunk, and scraps of another tree hang
// at the crown. Here the object is laid over the ground that goes on behind it, both from the game's own tiles.
//
// The map and the tile memory of the game stay as they are, and so do its collision and its saves. The corrected
// tiles stand in the tile memory only while one frame is drawn, and the host gets them beside the game's own.
#ifndef GAME_HOOKS_CORRECTED_TILES_H
#define GAME_HOOKS_CORRECTED_TILES_H

#include "src/types.h"
#include "animated_bush.h"

struct Ppu;

enum {
  kCorrected_Rows = 50,
  // The rows of the table, then the tiles laid together for the border of the area (seam_pieces.h).
  kCorrected_Bush = kCorrected_Rows + 96,
  kCorrected_AllRows = kCorrected_Bush + kBush_Families * kBush_Poses * kBush_Quarters,
  kCorrected_Side = 8,
  kCorrected_Pixels = kCorrected_Side * kCorrected_Side,
  kCorrected_TileWords = 16,
  kCorrected_MaxPlaces = 2000,
  // Set on a composed pixel that belongs to the ground behind the object, beside its color number.
  kCorrected_Behind = 0x80,
};

typedef struct TilesAround {
  uint16 above, below, left, right;
} TilesAround;

// Whether the option is on and an area of the outdoors is shown.
bool CorrectedTiles_On(void);
int WasmEnvironmentSpriteParts(void);
// A quick look, before the neighbors of a tile are asked for.
bool CorrectedTiles_MayBeWrong(uint16 word);
// The row of the table for a tile and its neighbors, or -1.
int CorrectedTiles_Find(uint16 word, const TilesAround *around);
// The word that names the object: its palette row, its priority and, for a whole tile, its number.
uint16 CorrectedTiles_Word(int row);
bool CorrectedTiles_IsWhole(int row);
// The color number of one pixel of a word, as the tile stands in the picture.
uint8 CorrectedTiles_Pixel(const uint16 *pictures, uint16 word, int x, int y);
// Writes 64 color numbers as a tile.
void CorrectedTiles_Write(uint16 *tile, const uint8 *pixels);
// Whether some row is laid together from the ground tile |number|.
bool CorrectedTiles_IsSource(int number);
// The color numbers 0 to 15 of a row, as the tile stands in the picture, from the ground's tile pictures.
// The ground behind the object has kCorrected_Behind too.
void CorrectedTiles_Compose(int row, const uint16 *pictures, uint8 *out);

// Where a whole area is corrected, for the host: the places, and the picture of each row in palette numbers.
typedef struct CorrectedArea {
  int32 record[4];
  uint16 places[kCorrected_MaxPlaces * 2];
  uint8 drawn[kCorrected_AllRows * kCorrected_Pixels], bare[kCorrected_AllRows * kCorrected_Pixels];
} CorrectedArea;

// |bare| are the same pictures without painted shadows, or NULL. The address of the record, 0 with nothing to correct.
// |tiles| gets the finished words of the area's border.
int CorrectedArea_Read(CorrectedArea *area, uint16 *tiles, const uint16 *pictures, const uint16 *bare);

// Around the lines of a frame, inside the light's own pair, whose tile memory without painted shade they read.
void GameHook_CorrectedTilesBegin(struct Ppu *ppu);
void GameHook_CorrectedTilesEnd(struct Ppu *ppu);

#endif  // GAME_HOOKS_CORRECTED_TILES_H
