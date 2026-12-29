/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"

#include "src/variables.h"

/**
 * North and south doors that lead to a room that is not the grid neighbour.
 *
 * The engine steps one row of the room grid when the player leaves through a north or south
 * door. The cartridge has a door type that goes to a room named in the header instead: a
 * north door uses the last travel slot and a south door the one before it, the same two slots
 * its east and west doors of that type use. Two doors of the palace are of that kind, the one
 * from the hub up to the room before the last arena and the one back down.
 *
 * This runs right after the engine's own step. When the stepped room is not a palace room and
 * the header names a destination, it puts that room in place and moves the player, the camera
 * and the room bounds by the distance between the two grid cells, so the scroll that follows
 * joins the two rooms as if they touched.
 */

enum { kSouthSlot = 3,
       kNorthSlot = 4,
       kRoomPixels = 0x200,
       kFollowerSteps = 20 };

static void ShiftBounds(RoomBounds *bounds, int by) {
  bounds->a0 += by;
  bounds->a1 += by;
  bounds->b0 += by;
  bounds->b1 += by;
}

void GbaAlttp_RetargetVerticalDoor(bool up) {
  if (!GbaAlttp_IsBakedRoomActive() || GbaAlttpFindRoom(dungeon_room_index) >= 0)
    return;
  uint8 target = dung_hdr_travel_destinations[up ? kNorthSlot : kSouthSlot];
  uint8 stepped = BYTE(dungeon_room_index);
  if (target == 0)
    return;
  int dx = ((target & 0xf) - (stepped & 0xf)) * kRoomPixels;
  int dy = ((target >> 4) - (stepped >> 4)) * kRoomPixels;
  link_x_coord += dx;
  BG2HOFS_copy2 += dx;
  ShiftBounds(&room_bounds_x, dx);
  link_y_coord += dy;
  BG2VOFS_copy2 += dy;
  ShiftBounds(&room_bounds_y, dy);
  for (int i = 0; i < kFollowerSteps; i++) {
    tagalong_x_hi[i] = link_x_coord >> 8;
    tagalong_y_hi[i] = link_y_coord >> 8;
  }
  BYTE(dungeon_room_index) = target;
}
