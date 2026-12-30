/* @layer core-game-hooks @kind native */
// Dim flashes: a picture whose colours jump all at once follows slowly instead. It covers every such jump of
// the game, whoever makes it: lightning, medallions, boss hits, warps.
//
// Nothing here writes the game's memory. Only the picture unit's colours are changed, for the time of one
// draw, and put back after it. Off, the two hooks test one flag and the frame is the same byte for byte.
#ifndef GAME_HOOKS_DIM_FLASHES_H
#define GAME_HOOKS_DIM_FLASHES_H

#include "src/types.h"

struct Ppu;

// Around the lines of a frame (ZeldaDrawPpuFrame), outside every other pair of hooks that reads the colours.
void GameHook_DimFlashesBegin(struct Ppu *ppu);
void GameHook_DimFlashesEnd(struct Ppu *ppu);

// The colours the last picture was drawn with, for a host that draws parts of it again.
const uint16 *DimFlashes_ShownColors(const struct Ppu *ppu);

#endif  // GAME_HOOKS_DIM_FLASHES_H
