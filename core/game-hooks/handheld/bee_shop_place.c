/* @layer core-game-hooks @kind native */
#include "bee_shop.h"

#include "gba_alttp_internal.h"
#include "handheld.h"
#include "src/assets.h"
#include "src/dungeon.h"
#include "src/variables.h"

enum {
  kMapColumns = 64,
  kHouseColumn = 37,
  kHouseRow = 37,
  kHouseColumns = 7,
  kHouseRows = 6,
  kHouseQuarter = 0x61,    // the quarter of the village the whole house stands in
  kQuarterBlocks = 32,
  kArriveX = 0x1178,
  kArriveY = 0x25d8,
  kObjectsEntry = 0,
  kDoorsEntry = 1,
  kLikeEntrance = 0x40,    // an entrance of a house whose row agrees in all that is not a place
  kCreature = 0x0b,
  kCreatureFrom = 10 << 8 | 0x78,  // column 0x28, row 0x27
  kCreatureTo = 14 << 8 | 0x39,    // column 0x29, row 0x33
};

/* The house in the blocks of the original, over the ruin that stands there: roof, wall and path. */
static const uint16 kHouse[kHouseRows][kHouseColumns] = {
  {0x34, 0x34, 0x34, 0x34, 0x34, 0x34, 0xec},
  {0x3fc, 0x3fd, 0x3fe, 0x3fe, 0x3ff, 0x400, 0xf0},
  {0x402, 0x403, 0x404, 0x404, 0x405, 0x406, 0xf0},
  {0x40a, 0x40b, 0x40c, 0x40d, 0x40b, 0x40e, 0xf0},
  {0xf9, 0xfa, 0xfb, 0xfc, 0xfd, 0xfe, 0xff},
  {0x34, 0x34, 0xad5, 0xad6, 0x34, 0x34, 0x34},
};

static const uint8 kHeader[14] = {0x00, 0x02, 0x03, 0x05};
static const uint8 kSprites[] = {0x00, 0x16, 0x17, 0xbb, 0xff};
static const uint8 kNoSecrets[] = {0xff, 0xff};

bool BeeShop_IsOpen(void) {
  return Handheld(kHandheld_BeeShop) != 0 && GbaAlttpAsset(kGbaAssetBeeShopRoom).size != 0;
}

static bool IsShop(int room) {
  return room == kBeeShop_Room && BeeShop_IsOpen();
}

const uint8 *BeeShop_Objects(int room) {
  return IsShop(room) ? FindIndexInMemblk(GbaAlttpAsset(kGbaAssetBeeShopRoom), kObjectsEntry).ptr : NULL;
}

const uint16 *BeeShop_Doors(int room) {
  return IsShop(room) ? (const uint16 *)FindIndexInMemblk(GbaAlttpAsset(kGbaAssetBeeShopRoom), kDoorsEntry).ptr : NULL;
}

const uint8 *BeeShop_Header(uint16 room) {
  return IsShop(room) ? kHeader : NULL;
}

const uint8 *BeeShop_Sprites(uint16 room) {
  return IsShop(room) ? kSprites : NULL;
}

const uint8 *BeeShop_Secrets(uint16 room) {
  return IsShop(room) ? kNoSecrets : NULL;
}

int GameHook_EntranceRow(int entrance) {
  return entrance == kBeeShop_Entrance && BeeShop_IsOpen() ? kLikeEntrance : entrance;
}

void GameHook_ArriveInBeeShop(void) {
  if (which_entrance != kBeeShop_Entrance || !BeeShop_IsOpen())
    return;
  dungeon_room_index = dungeon_room_index2 = kBeeShop_Room;
  BG1VOFS_copy = BG2VOFS_copy = BG1VOFS_copy2 = BG2VOFS_copy2 = 0x2510;
  BG1HOFS_copy = BG2HOFS_copy = BG1HOFS_copy2 = BG2HOFS_copy2 = 0x1100;
  if (WORD(sram_progress_indicator)) {
    link_y_coord = kArriveY;
    link_x_coord = kArriveX;
  }
  camera_x_coord_scroll_low = 0x17f;
  camera_x_coord_scroll_hi = camera_x_coord_scroll_low + 2;
  room_bounds_y.a0 = 0x2500;
  room_bounds_y.b0 = 0x2400;
  room_bounds_y.a1 = room_bounds_y.b1 = 0x2510;
  room_bounds_x.a0 = room_bounds_x.b0 = room_bounds_x.a1 = 0x1100;
  room_bounds_x.b1 = 0x1200;
  link_quadrant_x = 1;
}

uint8 GameHook_BeeShopDoor(uint16 pos) {
  return pos == kBeeShop_Door && BYTE(overworld_area_index) == kBeeShop_Village && BeeShop_IsOpen() ? kBeeShop_Entrance : 0;
}

static void DrawHouse(uint16 *corner) {
  for (int row = 0; row < kHouseRows; row++)
    for (int column = 0; column < kHouseColumns; column++)
      corner[row * kMapColumns + column] = kHouse[row][column];
}

void GameHook_BeeShopHouse(uint16 *map, uint16 screen) {
  if (BYTE(screen) == kBeeShop_Village && BeeShop_IsOpen())
    DrawHouse(map + kHouseRow * kMapColumns + kHouseColumn);
}

void BeeShop_HouseInQuarter(uint16 *map, int quarter) {
  if (quarter == kHouseQuarter && BeeShop_IsOpen())
    DrawHouse(map + (kHouseRow - kQuarterBlocks) * kMapColumns + kHouseColumn - kQuarterBlocks);
}

int BeeShop_EntranceCount(int count) {
  return BeeShop_IsOpen() && count <= kBeeShop_Entrance ? kBeeShop_Entrance + 1 : count;
}

BeeShopEntrance BeeShop_EntranceAt(int entrance, int count) {
  if (entrance == kBeeShop_Entrance && BeeShop_IsOpen())
    return (BeeShopEntrance){kBeeShop_Room, kArriveX, kArriveY, kEntranceData_startingBg[kLikeEntrance]};
  if (entrance >= count)
    return (BeeShopEntrance){kNoRoom};
  return (BeeShopEntrance){kEntranceData_rooms[entrance], kEntranceData_playerX[entrance], kEntranceData_playerY[entrance],
                           kEntranceData_startingBg[entrance]};
}

void GameHook_BeeShopVillage(void) {
  if (BYTE(overworld_area_index) != kBeeShop_Village || !BeeShop_IsOpen() || sprite_where_in_overworld[kCreatureFrom] != kCreature + 1)
    return;
  sprite_where_in_overworld[kCreatureFrom] = 0;
  sprite_where_in_overworld[kCreatureTo] = kCreature + 1;
}
