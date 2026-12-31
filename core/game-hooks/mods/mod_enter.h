/* @layer core-game-hooks @kind native */
// A rule sends the player into a house or a room of its own (mod_enter.c).
#ifndef GAME_HOOKS_MODS_MOD_ENTER_H
#define GAME_HOOKS_MODS_MOD_ENTER_H

// Through entrance |entrance|, from outside or from inside.
void Mods_Enter(int entrance);

// Before a frame of the game: gives a player who leaves a room of a mod the way out he had before.
void Mods_LeaveFrameStart(void);

#endif  // GAME_HOOKS_MODS_MOD_ENTER_H
