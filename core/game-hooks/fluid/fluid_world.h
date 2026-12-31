/* @layer core-game-hooks @kind native */
#ifndef FLUID_WORLD_H
#define FLUID_WORLD_H

#include "src/types.h"

// Trials for a world without transitions (plans/fluid-world.html). Off until a harness asks through
// WasmFluidSet, and then only behind the developer tools: with it off every call here gives back what
// it was handed.

// Takes over the test for leaving an outdoor area. True: nothing more to do this frame. False: the
// game's own code goes on, and a crossing that was just decided stands on the game's own trigger line.
bool GameHook_FluidBorder(void);

// The kind of ground under the player outdoors (x in tiles, y in pixels), from the neighbour when the
// point lies outside the loaded area and its ground was handed over. Only the player asks here: what else
// moves outdoors stays on the ground of its own area.
uint8 GameHook_FluidTile(uint16 x, uint16 y, uint8 own);

// Opens the picture past the edge of the loaded area, so the host can lay the neighbour under it.
void GameHook_FluidView(int *left, int *right, int *top, int *bottom);

#endif  // FLUID_WORLD_H
