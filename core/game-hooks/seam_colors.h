/* @layer core-game-hooks @kind native */
// Two areas beside each other can have the same rock in other colors, and the border is a line. With the land without
// borders the colors go over into each other: near the border a color of one area moves toward the color the same
// palette place has in the other area, half of the way at the border itself and nothing of it further inside.
//
// It changes the finished picture of the ground only. Figures, the HUD and the game's own colors stay as they are.
#ifndef GAME_HOOKS_SEAM_COLORS_H
#define GAME_HOOKS_SEAM_COLORS_H

#include "src/types.h"

struct Ppu;

enum { kSeamColors_Slots = 128 };

// Before the lines of a frame: finds the borders of the shown area.
void SeamColors_Begin(const struct Ppu *ppu);
// After a line is drawn. |pixels| is the line with four bytes a pixel, |red| the byte that holds red, 0 or 2.
void GameHook_SeamColorLine(const struct Ppu *ppu, int y, uint8 *pixels, int red);

// True while the picture shows the land without borders. |left| and |top| are the world place of the picture's corner,
// where |top| goes with line 0.
bool SeamColors_IsLand(const struct Ppu *ppu);
void SeamColors_Corner(const struct Ppu *ppu, int *left, int *top);
// The ground colors of an area as the game loads them.
void SeamColors_Read(int area, uint16 *colors);

#endif  // GAME_HOOKS_SEAM_COLORS_H
