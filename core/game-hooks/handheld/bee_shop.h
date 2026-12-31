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
};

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
