/* @layer core-game-hooks @kind native */
// The buried instrument's tile, moved by a seed (flute_dig_spot.c).
#ifndef FLUTE_DIG_SPOT_H
#define FLUTE_DIG_SPOT_H

#include "src/types.h"

// This feature's bit in the WRAM gate word kRam_Features4. The bits below it are listed in
// features.h; GameHook_ParityMask strips this one under Vanilla Safe.
enum { kFluteDigSpot_Gate = 1u << 17 };

// The position the shovel handler takes for the buried item: the seed's, or |vendored_pos| when none
// is armed (overworld.c, Overworld_ToolAndTileInteraction).
uint16 GameHook_FluteDigSpot(uint16 vendored_pos);

// The dug-up item |k| on its first frame: when the seed moved the tile, the item is put over the
// drawn tile and |*dx|, |*dy| say by how much. False, with nothing written, on every other frame
// and whenever the tile is the original one.
bool FluteDigSpot_MoveSpawn(int k, int *dx, int *dy);

#endif  // FLUTE_DIG_SPOT_H
