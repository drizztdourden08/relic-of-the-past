/* @layer core-game-hooks @kind native */
// The logo, the sword and "Press Start" of the handheld version on the game's own title screen.
#ifndef HANDHELD_TITLE_PICTURE_H
#define HANDHELD_TITLE_PICTURE_H

struct Ppu;

/** Around the draw of one picture. Call sites: ZeldaDrawPpuFrame (zelda_rtl.c). */
void GameHook_TitlePictureBegin(struct Ppu *ppu);
void GameHook_TitlePictureEnd(struct Ppu *ppu);

#endif  // HANDHELD_TITLE_PICTURE_H
