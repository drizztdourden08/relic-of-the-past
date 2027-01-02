/* @layer core-game-hooks @kind native */
#ifndef GAME_HOOKS_ANIMATED_BUSH_H
#define GAME_HOOKS_ANIMATED_BUSH_H
#include "src/types.h"
int BushQuarter(uint16 word);
int BushBend(int x, int y, int dx, int dy, int direction, int tick);
void BushGroundPixels(const uint16 *pictures, uint16 word, int bend, uint8 *out);
#endif
