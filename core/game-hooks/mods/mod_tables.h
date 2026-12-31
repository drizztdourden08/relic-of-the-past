/* @layer core-game-hooks @kind native */
// Tables of the game that a mod brings its own copy of (mod_tables.c).
#ifndef GAME_HOOKS_MODS_MOD_TABLES_H
#define GAME_HOOKS_MODS_MOD_TABLES_H

#include "src/types.h"

// The rooms that mods may add. The save block has a word for each, and the game uses none of them.
enum { kFirstModRoom = 0x128,
       kEndOfModRooms = 0x140,
       kEndOfRoomNumbers = 0x200 };

// Whether |room| has no data, asked only on a profile that ever gave a room to a mod. That holds for the
// numbers of the mods' rooms and for the ones behind them, where a step past the edge of such a room leads.
bool Mods_LostRoom(int room);

// Whether this profile ever gave a room to a mod.
bool Mods_EverHadRooms(void);

// Before a frame of the game: puts the copies in place, or the game's own tables under Vanilla Safe.
void Mods_TakeTables(void);

#endif  // GAME_HOOKS_MODS_MOD_TABLES_H
