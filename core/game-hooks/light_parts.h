/* @layer core-game-hooks @kind native */
// The pieces of the picture that belong to someone: one entry per OAM entry that is drawn, with the number
// of the character it belongs to (light_scene.h), its place in the picture and its tile and color row.
// From it the host finds the gem, the eye or the flame of a drawing, in every step of its animation.
//
// It only reads. It is filled while the light picture is recorded and stays empty otherwise.
#ifndef GAME_HOOKS_LIGHT_PARTS_H
#define GAME_HOOKS_LIGHT_PARTS_H

#include "src/types.h"

struct Ppu;

enum {
  kLightPart_FlipX = 1,
  kLightPart_FlipY = 2,
};

// |cast| is 0 for a piece that is no character's. |tile| is the 9 bit number of the entry, |cell| the word
// its first tile starts at in the video memory.
typedef struct LightPart {
  int16 x, y;
  uint16 tile, cell;
  uint8 cast, size, row, flip;
} LightPart;

// Shared with the shadow anchors so both use the same OAM wrapping and fluid camera shift.
int LightParts_PictureX(const struct Ppu *ppu, int slot, int low, bool high);
int LightParts_PictureY(const struct Ppu *ppu, int slot, int low);
bool LightParts_IsHidden(const struct Ppu *ppu, int slot, int low);

// One entry of the sprite list as the game wrote it: |high| holds its size and ninth bit, |wide| the bits of
// the column above them, |look| tile and flags.
typedef struct LightEntry {
  uint8 low_x, low_y, high, wide;
  uint16 look;
} LightEntry;

// The piece an entry draws from OAM slot |slot|. It has no cast yet.
LightPart LightParts_Of(const struct Ppu *ppu, int slot, LightEntry entry);

// Between the numbers of the cast and the draw of the frame (light_scene_cast.c).
void LightParts_Keep(const struct Ppu *ppu);

#endif  // GAME_HOOKS_LIGHT_PARTS_H
