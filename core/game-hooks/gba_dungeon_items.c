/* @layer core-game-hooks @kind native */
/**
 * The place of the second cartridge's dungeon among the dungeon items.
 *
 * The cartridge gives this dungeon the palace byte of a house, 0xFF, so the engine keeps no map
 * and no compass for it. That byte stays as it is, because the mirror, the key count and the
 * restart after a death depend on it. The items get a number of their own beside it: the one
 * after the base game's fourteen dungeons, whose bit no dungeon uses in the map and compass
 * words. The words are part of every save already.
 */
#include "gba_alttp_internal.h"

#include "src/variables.h"

enum { kNoPalace = 0xff,
       kItemPalace = 14,
       kFirstPalaceBit = 0x8000 };

uint16 GbaAlttp_DungeonItemPalace(uint16 palace_x2) {
  return palace_x2 == kNoPalace && GbaAlttp_IsBakedRoomActive() ? kItemPalace * 2 : palace_x2;
}

int GbaAlttp_DungeonItemBit(int engine_bit) {
  return BYTE(cur_palace_index_x2) == kNoPalace && GbaAlttp_IsBakedRoomActive() ? kFirstPalaceBit >> kItemPalace : engine_bit;
}
