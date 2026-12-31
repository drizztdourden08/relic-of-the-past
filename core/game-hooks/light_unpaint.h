/* @layer core-game-hooks @kind native */
// The shadows the artists painted into the pictures: under trees, beside houses, behind a rise. The light
// casts its own, so while it asks for a picture without the game's ovals these go as well.
//
// A tile is known by its picture, never by its number, because the game reloads its tiles all the time.
// For the draw of one frame the shadow pixels in the tile memory get the colour number of the ground, and
// after the draw the memory is put back. The game never sees the change.
#ifndef GAME_HOOKS_LIGHT_UNPAINT_H
#define GAME_HOOKS_LIGHT_UNPAINT_H

#include "src/types.h"

struct Ppu;

// The bands are the wide dark strips on low ground behind a rise. Houses and castle walls are drawn with the
// same tiles, so they belong to the group. Taking kUnpaint_Bands out of kUnpaint_All brings both back.
enum {
  kUnpaint_Ground = 1,
  kUnpaint_Bands = 2,
  kUnpaint_Sprites = 4,
  kUnpaint_Fire = 8,
  kUnpaint_All = kUnpaint_Ground | kUnpaint_Bands | kUnpaint_Sprites,
};

// |hash| is the FNV-1a of the 64 colour numbers, each one higher, row by row (tile-hash.ts has the same).
// |rows| marks the shadow, one byte per row with the left pixel in the highest bit. |color| is what those
// pixels become; 0 is the clear colour, behind which the ground lies. |area| is the one outdoor area a row counts
// for, or 0 for all of them: a plain square is the ground itself elsewhere. A shadow of two colours has two rows,
// one after the other.
typedef struct UnpaintTile {
  uint32 hash;
  uint8 rows[8];
  uint8 color;
  uint8 group;
  uint8 area;
} UnpaintTile;

extern const UnpaintTile kUnpaintTiles[];
extern const int kUnpaintTiles_Count;

// |ground| also takes the shadows out of the ground's pictures, not only out of the sprites'.
void LightUnpaint_Begin(struct Ppu *ppu, bool ground);
void LightUnpaint_End(struct Ppu *ppu);
// Takes the drawn flames out of a room's tiles, for a host that draws the fire itself.
void LightUnpaint_Fire(struct Ppu *ppu);

#endif  // GAME_HOOKS_LIGHT_UNPAINT_H
