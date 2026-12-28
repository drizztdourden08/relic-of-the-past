/* @layer core-game-hooks @kind native */
/**
 * Where this dungeon's rooms remember the pots already looked under.
 *
 * The engine keeps one word of looked-under pots per room, in a table of 0x140 words indexed
 * by room number. Its own rooms use the first 0x128. A room of this dungeon has a number past
 * the end of the table, so the engine's own index read and wrote the tables that follow it:
 * a pot's item could be marked as taken before it was ever lifted, and the torch table was
 * written over. These rooms take the spare words at the end of the table, one each, in the
 * order of the dungeon's room list. The engine clears the whole table with its own pots, so
 * nothing new is saved.
 */
#include "gba_alttp_internal.h"

enum { kFirstSpareWord = 0x128,
       kSpareWords = 0x18 };

int GbaAlttp_PotsRevealedIndex(uint16 room) {
  if (!GbaAlttp_IsBankRoom(room))
    return room;
  int index = GbaAlttpFindRoom(room);
  if (index < 0 || index >= kSpareWords)
    return kFirstSpareWord + kSpareWords - 1;
  return kFirstSpareWord + index;
}
