/* @layer core-game-hooks @kind native */
// The differences of the handheld that are looks only: the calls of the vendored drawing code.
//
// What can be done to a finished picture is done to the PPU right before the draw and put back right
// after it, so nothing the game computes, saves or replays is touched.
#ifndef HANDHELD_LOOKS_H
#define HANDHELD_LOOKS_H

#include "src/types.h"
#include "src/sprite.h"

struct Ppu;

/** Before a picture is drawn and after it. Call site: ZeldaDrawPpuFrame (zelda_rtl.c). */
void GameHook_LooksBegin(struct Ppu *ppu);
void GameHook_LooksEnd(struct Ppu *ppu);

/** The four cells of an item in the hands of a Great Fairy. Call site: WishPond2_Draw (sprite_main.c). */
const DrawMultipleData *GameHook_FountainFloats(const DrawMultipleData *cells);

/** True when the dust of a wall that a bomb opened stays away. Call site: DoorDebris_Draw (ancilla.c). */
bool GameHook_WallDustStaysAway(void);

/** The digits of the big bomb's countdown. Call site: Hud_SuperBombIndicator (hud.c). */
void GameHook_BombCountdown(void);

/** The kind of guard a scene of the opening story shows. Call site: Sprite_SimulateSoldier (attract.c). */
uint8 GameHook_StoryGuard(uint8 type);

#endif  // HANDHELD_LOOKS_H
