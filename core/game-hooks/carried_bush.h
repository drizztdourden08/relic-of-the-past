/* @layer core-game-hooks @kind native */
// The leaves of a bush in the hero's hands, and of one that flies (animated_bush.h). Its four tiles get the pose while
// one frame is drawn and their own pixels back after it.
#ifndef GAME_HOOKS_CARRIED_BUSH_H
#define GAME_HOOKS_CARRIED_BUSH_H

struct Ppu;
void CarriedBush_Begin(struct Ppu *ppu);
void CarriedBush_End(void);

#endif  // GAME_HOOKS_CARRIED_BUSH_H
