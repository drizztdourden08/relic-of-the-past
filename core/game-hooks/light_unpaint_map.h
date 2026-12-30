/* @layer core-game-hooks @kind native */
// Exchanges painted shade that is laid as tiles of its own (light_unpaint_map.c).
#ifndef GAME_HOOKS_LIGHT_UNPAINT_MAP_H
#define GAME_HOOKS_LIGHT_UNPAINT_MAP_H

#include "src/types.h"

struct Ppu;

void LightUnpaintMap_Begin(struct Ppu *ppu, uint8 area);
void LightUnpaintMap_End(struct Ppu *ppu);

#endif  // GAME_HOOKS_LIGHT_UNPAINT_MAP_H
