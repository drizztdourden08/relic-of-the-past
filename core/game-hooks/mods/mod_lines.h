/* @layer core-game-hooks @kind native */
// Lines of text that mods bring along (mod_lines.c).
#ifndef GAME_HOOKS_MODS_MOD_LINES_H
#define GAME_HOOKS_MODS_MOD_LINES_H

#include "src/util.h"

// Whether |line| is a line of a mod that the core holds now.
bool Mods_LineExists(int line);

// The text of |line| when it is one of a mod, else false and |text| stays as it is.
bool Mods_ServeLine(int line, MemBlk *text);

#endif  // GAME_HOOKS_MODS_MOD_LINES_H
