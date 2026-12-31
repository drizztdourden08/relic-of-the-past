/* @layer core-game-hooks @kind native */
// The part of the picture a screen of 240 by 160 dots shows, with the HUD and the text inside it.
#ifndef HANDHELD_VIEW_H
#define HANDHELD_VIEW_H

#include "src/types.h"

struct Ppu;

/** Before row |line| of the frame is drawn, 0 for the start of a picture. Call site: ppu_runLine (ppu.c). */
void GameHook_HandheldViewLine(struct Ppu *ppu, int line);

/** The picture is drawn. Call site: ZeldaDrawPpuFrame (zelda_rtl.c). */
void GameHook_HandheldViewEnd(struct Ppu *ppu);

#endif  // HANDHELD_VIEW_H
