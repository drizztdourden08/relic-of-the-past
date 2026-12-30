/* @layer core-game-hooks @kind native */
// The doors of the overworld by their spot.
//
// The number the game gives an entrance does not name a door: seven healer fairies share one, and so do
// four shops. The spot does, so a seed that moves doors speaks of spots. A plain read of the game's
// tables and of what it keeps for the way out. Nothing here changes anything.
#include "game_hooks_internal.h"
#include "door_spots.h"
#include "src/assets.h"
#include "src/variables.h"

enum {
  kCaveWithTwoSpots = 112,
  kItsOtherSpot = 76,
  kFirstHouseRoom = 0x100,
  kFirstRoomOutside = 0x180,
  kHomeRoom = 0x104,
  kBlock = 16,
  kBlocksInRow = 64,
  kAreaSize = 512,
  kNear = 48,
};

uint8 DoorSpot_Entrance(int spot) {
  return kOverworld_Entrance_Id[spot];
}

uint16 DoorSpot_Room(int spot) {
  return kEntranceData_rooms[kOverworld_Entrance_Id[spot]];
}

uint8 DoorSpot_Area(int spot) {
  return (uint8)kOverworld_Entrance_Area[spot];
}

void DoorSpot_Place(int spot, uint16 *x, uint16 *y) {
  int area = DoorSpot_Area(spot), block = kOverworld_Entrance_Pos[spot] >> 1;
  *x = (area & 7) * kAreaSize + block % kBlocksInRow * kBlock;
  *y = (area >> 3 & 7) * kAreaSize + block / kBlocksInRow * kBlock;
}

int DoorSpot_Same(int spot) {
  return spot == kItsOtherSpot ? kCaveWithTwoSpots : spot;
}

int DoorSpot_CameBy(void) {
  int best = kNoSpot, nearest = kNear;
  for (int spot = 0; spot < kDoorSpots; spot++) {
    if (kOverworld_Entrance_Area[spot] != overworld_area_index_exit) continue;
    uint16 x, y;
    DoorSpot_Place(spot, &x, &y);
    int far = abs((int)link_x_coord_exit - x) + abs((int)link_y_coord_exit - y);
    if (far < nearest) nearest = far, best = spot;
  }
  return best == kNoSpot ? kNoSpot : DoorSpot_Same(best);
}

bool DoorSpot_KeepsTheWayOut(uint16 room) {
  return room >= kFirstHouseRoom && room < kFirstRoomOutside && room != kHomeRoom;
}
