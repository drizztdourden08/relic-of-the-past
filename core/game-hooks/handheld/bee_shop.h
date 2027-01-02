/* @layer core-game-hooks @kind native */
// The bee and fairy shop of the second cartridge in the Village of Outcasts (kHandheld_BeeShop).
//
// It is a room and an entrance the original does not have. No table grows for them: every reader of a
// table asks here first. So a table that a mod swapped for its own copy changes nothing, and with the
// option off nobody finds the shop.
#ifndef BEE_SHOP_H
#define BEE_SHOP_H

#include "src/types.h"

enum {
  kBeeShop_Room = 0x128,
  kBeeShop_Entrance = 0x88,
  kBeeShop_Door = 0x144e,  // the block of the door in the village's map: row 40, column 39
  kBeeShop_Village = 0x58,
  kNoRoom = 0xffff,
};

/** What the navigation and the teleport read of an entrance. */
typedef struct BeeShopEntrance {
  uint16 room, x, y;
  uint8 starting_bg;
} BeeShopEntrance;

// ─── The place (bee_shop_place.c) ───

/** True while the shop exists. */
bool BeeShop_IsOpen(void);

/** Objects, doors, header, creatures and secrets of the shop, or NULL for any other room. Call sites:
 *  GetDungeonRoomLayout, GetRoomDoorInfo and GetRoomHeaderPtr (dungeon.c), gba_alttp.c. */
const uint8 *BeeShop_Objects(int room);
const uint16 *BeeShop_Doors(int room);
const uint8 *BeeShop_Header(uint16 room);
const uint8 *BeeShop_Sprites(uint16 room);
const uint8 *BeeShop_Secrets(uint16 room);

/** The row of the entrance tables to read for |entrance|. */
int GameHook_EntranceRow(int entrance);

/** After the row was read: Link stands in the shop. Call site: Dungeon_LoadEntrance (dungeon.c). */
void GameHook_ArriveInBeeShop(void);

/** The entrance behind the door at |pos| of the area's map, or 0. Call site: overworld.c. */
uint8 GameHook_BeeShopDoor(uint16 pos);

/** Builds the house in the village's map. Call site: Overworld_HandleOverlaysAndBombDoors (overworld.c). */
void GameHook_BeeShopHouse(uint16 *map, uint16 screen);

/** The same in the map of one quarter of an area, for the navigation. |map| is 64 blocks wide. Call
 *  site: WasmBuildOverworldAttrGrid (state_queries_grids.c). */
void BeeShop_HouseInQuarter(uint16 *map, int quarter);

/** How many entrances there are when the tables hold |count|, and one of them. An entrance between the
 *  tables and the shop leads to kNoRoom. Call sites: state_queries_tables.c, dev_teleport_room.c. */
int BeeShop_EntranceCount(int count);
BeeShopEntrance BeeShop_EntranceAt(int entrance, int count);

/** The creature that stands where the house is steps aside. Call site: Overworld_LoadSprites (sprite.c). */
void GameHook_BeeShopVillage(void);

// ─── The seller (bee_shop_seller.c) ───

/** Fills the shelves. False when the seller is another one. Call site: SpritePrep_Shopkeeper. */
bool GameHook_StockBeeShop(int k);

/** Runs a shelf of the shop. Call site: Sprite_BB_Shopkeeper (sprite_main.c). */
bool GameHook_RunBeeShelf(int k);

/** What the seller says in place of |message|. Call site: Shopkeeper_StandardClerk. */
uint16 GameHook_ClerkLine(int k, uint16 message);

#endif  // BEE_SHOP_H
