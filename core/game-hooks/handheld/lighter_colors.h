/* @layer core-game-hooks @kind native */
// The lighter picture of the handheld version (lighter_colors.c). Called around each drawn frame by dim_flashes.c.
#ifndef LIGHTER_COLORS_H
#define LIGHTER_COLORS_H

#include "snes/ppu.h"
#include "src/types.h"

/** Lends the picture unit the lighter colors for the frame that is drawn. */
void LighterColors_Begin(Ppu *ppu);

/** Gives it its own colors back. */
void LighterColors_End(Ppu *ppu);

/** One color as the picture shows it. */
uint16 LighterColors_Of(uint16 color);

/** What the last frame showed, for a renderer that reads the colors after it was drawn. */
const uint16 *LighterColors_Shown(const uint16 *colors);

#endif  // LIGHTER_COLORS_H
