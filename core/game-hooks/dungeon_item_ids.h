/* @layer core-game-hooks @kind native */
// Virtual receive ids for the four DUNGEON-FLAVOURED item families: the encoding shared by
// dungeon_item_grants.c and its probes, mirrored by
// packages/game-data/src/data/dungeon-item-receive-id/dungeon-item-receive-id.constants.ts.
//
// WHY AN ID PER (KIND, DUNGEON). Every record of a family shares one native receive id
// (small key 0x24, big key 0x32, map 0x33, compass 0x25) and the native grant credits the
// dungeon the player is STANDING IN, since misc.c's receipt writes the bitfield bit
// 0x8000 >> (cur_palace_index_x2 >> 1) and bumps the live key count, which the dungeon
// exit flushes into that dungeon's earned-count byte. So the target has to travel with the
// grant, and the ONLY channel every delivery path shares is the id itself: six override
// tables store one uint8 per entry, and an online delivery arrives as a bare id through
// WasmGrantItemWithReceipt with no entry behind it at all. A "target dungeon" field on the
// override entry would cover the tables and miss delivery entirely, and a separately armed
// target register would be a second control racing the id it belongs to. The id carries it,
// exactly as a prize crystal's id carries which crystal it banks (prize_grants.c).
//
// THE ENCODING. Nibble-aligned above the prize span, so the id reads directly in a log and
// decodes in two masks with no table:
//
//   0xC0 | (kind << 4) | palace_index      kind 0 small key · 1 big key · 2 map · 3 compass
//
//   0xC0-0xCD  small key, palace index 0-13      0xE0-0xED  map
//   0xD0-0xDD  big key                            0xF0-0xFD  compass
//
// The palace index is the game's own cur_palace_index_x2 >> 1, so 0-13 covers every dungeon
// of the base game. Index 14 is the second cartridge's dungeon (gba_dungeon_items.c), which has a
// map and a compass and no keys: 0xEE map, and 0xEF compass, because 0xFE is the foreign item
// (foreign_item.c). 0xCE and 0xDE are the Skeleton Keys (key_bundles.h). The other ids per block
// above 13 are never valid. The gap at 0x82-0xBF, between the last prize id and this block, is the price
// of that alignment. Its first id is the ocarina's progressive id (progressive_grants.c) and
// 0xB0-0xBF the foreign icons (foreign_item.c); the rest is free.
#ifndef DUNGEON_ITEM_IDS_H
#define DUNGEON_ITEM_IDS_H

#include "src/types.h"

#define DUNGEON_ITEM_VIRT_FIRST 0xC0
#define DUNGEON_ITEM_VIRT_LAST 0xFD
#define DUNGEON_ITEM_KIND_COUNT 4
// Palace indices 0-13: the whole range cur_palace_index_x2 >> 1 can name.
#define DUNGEON_ITEM_PALACE_COUNT 14
// The keyless dungeon after them and the ids of its two items.
#define DUNGEON_ITEM_KEYLESS_PALACE 14
#define DUNGEON_ITEM_KEYLESS_MAP 0xEE
#define DUNGEON_ITEM_KEYLESS_COMPASS 0xEF
#define DUNGEON_ITEM_COMPASS_KIND 3

// The native receive id each kind presents as, in kind order. These are the ids the vanilla
// receipt already knows how to draw, message and apply; the hook only redirects WHERE it
// applies them.
static const uint8 kDungeonItemNativeId[DUNGEON_ITEM_KIND_COUNT] = {0x24, 0x32, 0x33, 0x25};

static inline int DungeonItemPalaceOfId(uint8 item) {
  return item == DUNGEON_ITEM_KEYLESS_COMPASS ? DUNGEON_ITEM_KEYLESS_PALACE : item & 0x0f;
}

static inline int DungeonItemKindOfId(uint8 item) {
  return item == DUNGEON_ITEM_KEYLESS_COMPASS ? DUNGEON_ITEM_COMPASS_KIND : (item - DUNGEON_ITEM_VIRT_FIRST) >> 4;
}

static inline bool DungeonItemIdIsValid(uint8 item) {
  if (item == DUNGEON_ITEM_KEYLESS_MAP || item == DUNGEON_ITEM_KEYLESS_COMPASS)
    return true;
  return item >= DUNGEON_ITEM_VIRT_FIRST && DungeonItemPalaceOfId(item) < DUNGEON_ITEM_PALACE_COUNT;
}

#endif  // DUNGEON_ITEM_IDS_H
