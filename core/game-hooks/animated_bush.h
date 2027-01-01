/* @layer core-game-hooks @kind native */
#ifndef GAME_HOOKS_ANIMATED_BUSH_H
#define GAME_HOOKS_ANIMATED_BUSH_H
#include "src/types.h"
struct Ppu;
int BushQuarter(uint16 word);
void BushPixels(int quarter, int tick, bool held, uint8 *out);
void BushHeld_Mark(int sprite, const OamEnt *entry);
void BushHeld_Begin(struct Ppu *ppu);
void BushHeld_End(struct Ppu *ppu);
#endif
