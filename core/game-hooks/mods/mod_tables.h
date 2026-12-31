/* @layer core-game-hooks @kind native */
// Tables of the game that a mod brings its own copy of (mod_tables.c).
#ifndef GAME_HOOKS_MODS_MOD_TABLES_H
#define GAME_HOOKS_MODS_MOD_TABLES_H

// Before a frame of the game: puts the copies in place, or the game's own tables under Vanilla Safe.
void Mods_TakeTables(void);

#endif  // GAME_HOOKS_MODS_MOD_TABLES_H
