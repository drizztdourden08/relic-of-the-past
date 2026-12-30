/* @layer core-game-hooks @kind native */
/**
 * A player who stands outside the room he is in.
 *
 * A landing that went wrong could put him past the wall of a room of the second cartridge's palace,
 * where nothing is drawn and no way leads back, and a save made there keeps him there. Such a player
 * goes to the door he came by: the one his line still points at, or else the first the room has.
 * Every door of these rooms ends in the room next to it before he can leave the map on foot.
 */
#include "gba_alttp_internal.h"
#include "session_marks.h"

#include <stdlib.h>

#include "src/variables.h"
#include "src/player.h"
#include "src/zelda_rtl.h"

enum { kModuleRoom = 7,
       kRoomPixels = 512,
       kPastTheEdge = 32,
       kFramesOutside = 8,
       kDoorSlots = 16,
       kNoDoor = -1,
       kCellPixels = 8,
       kCells = 64,
       kFirstInner = 8,
       kLastInner = 52,
       kSameLine = 12,
       kMiddleOfDoor = 8,
       kBehindNearWall = 24,
       kBehindNorthWall = 56,
       kBehindFarWall = 440 };

enum { kNorth = 0,
       kSouth = 1,
       kWest = 2,
       kEast = 3 };

static SESSION_MARK uint8 g_frames;

static uint16 RoomX(void) { return (uint16)((dungeon_room_index & 0xf) * kRoomPixels); }

static uint16 RoomY(void) { return (uint16)((dungeon_room_index >> 4) * kRoomPixels); }

static bool IsPast(uint16 at, uint16 from) {
  int16 in = (int16)(at - from);
  return in < -kPastTheEdge || in >= kRoomPixels + kPastTheEdge;
}

static bool StandsOutside(void) {
  return GbaAlttp_IsPalaceActive() && main_module_index == kModuleRoom && submodule_index == 0
      && (IsPast(link_x_coord, RoomX()) || IsPast(link_y_coord, RoomY()));
}

static bool IsSideways(int door) {
  return dung_door_direction[door] >= kWest;
}

static int Column(int door) { return dung_door_tilemap_address[door] / 2 % kCells; }

static int Row(int door) { return dung_door_tilemap_address[door] / 2 / kCells; }

/* A door in the outer wall. The two halves of a room have doors between them as well. */
static bool LeadsOut(int door) {
  if (!dung_door_tilemap_address[door])
    return false;
  int across = IsSideways(door) ? Column(door) : Row(door);
  return dung_door_direction[door] % 2 ? across > kLastInner : across < kFirstInner;
}

static uint16 LineOf(int door) {
  return IsSideways(door) ? Row(door) * kCellPixels : Column(door) * kCellPixels + kMiddleOfDoor;
}

static bool IsOnLineOf(int door) {
  int line = (IsSideways(door) ? link_y_coord : link_x_coord) % kRoomPixels;
  return abs(line - LineOf(door)) <= kSameLine;
}

static int DoorHeCameBy(void) {
  int first = kNoDoor;
  for (int door = 0; door < kDoorSlots; door++) {
    if (!LeadsOut(door))
      continue;
    if (IsOnLineOf(door))
      return door;
    if (first == kNoDoor)
      first = door;
  }
  return first;
}

static void PutBehind(int door) {
  static const uint16 kBehind[] = {kBehindNorthWall, kBehindFarWall, kBehindNearWall, kBehindFarWall};
  uint16 across = kBehind[dung_door_direction[door]];
  link_x_coord = RoomX() + (IsSideways(door) ? across : LineOf(door));
  link_y_coord = RoomY() + (IsSideways(door) ? LineOf(door) : across);
}

void GbaAlttp_RescueFromOutside(void) {
  g_frames = StandsOutside() ? g_frames + 1 : 0;
  if (g_frames < kFramesOutside)
    return;
  g_frames = 0;
  int door = DoorHeCameBy();
  if (door != kNoDoor)
    PutBehind(door);
}
