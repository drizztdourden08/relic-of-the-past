/* @layer core-game-hooks @kind native */
// What stands on the screen for the length of a draw only. The title of the cartridge and the font of its
// item menu exchange tiles, cells and colours before a picture is drawn, and all of it goes back after,
// so the game never sees any of it and nothing has to be loaded again when an option goes off.
#ifndef HANDHELD_DRAWN_PICTURE_H
#define HANDHELD_DRAWN_PICTURE_H

#include "src/types.h"

struct Ppu;

/** Around the draw of one picture. Call sites: ZeldaDrawPpuFrame (zelda_rtl.c). */
void GameHook_DrawnPictureBegin(struct Ppu *ppu);
void GameHook_DrawnPictureEnd(struct Ppu *ppu);

/** Keeps video memory, colours and sprites as they are, to be put back after the draw. */
void DrawnPicture_Keep(const struct Ppu *ppu);

/** The colours and sprites that were kept. */
const uint16 *DrawnPicture_Colors(void);

/** The two pictures that use it. */
void TitlePicture_Draw(struct Ppu *ppu);
void MenuWords_Draw(struct Ppu *ppu);

#endif  // HANDHELD_DRAWN_PICTURE_H
