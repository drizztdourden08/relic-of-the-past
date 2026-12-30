/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"

#include "src/variables.h"
#include "src/zelda_rtl.h"

/**
 * Landing for teleport-door travel between non-adjacent rooms.
 *
 * The engine's transition treats every horizontal crossing as an adjacent seam: the player
 * keeps the seam offset (the room's far margin), rides the camera, then snaps to a landing
 * table keyed off the attribute under them - all derived from geometry these doors don't
 * have. Instead the arrival stands in the destination door mouth, holds still through the
 * pan, and steps out just clear of the door frame, which is where the original game leaves
 * the player.
 *
 * Whether such a way is under way is read from the game's own memory every time: the change of
 * room, its direction and the tile the player stood on when it began, the same tile the engine
 * itself asked. Nothing is remembered beside it, so a loaded save, a quit or a walk that is only
 * worked out can never leave a landing behind for the next door.
 */
enum {
  kTeleportEnterRight = 2,
  kTeleportEnterLeft = 3,
  kTeleportWestMouthX = 3 * 8,
  kTeleportWestStop = 0x14,
  kTeleportEastMouthX = 61 * 8,
  kTeleportEastStop = 0xdc,
  kNoArrival = 0,
};

static bool ChangesRoomSideways(void) {
  enum { kDungeonModule = 7,
         kBetweenRooms = 2 };
  return GbaAlttp_IsBakedRoomActive() && main_module_index == kDungeonModule && submodule_index == kBetweenRooms
      && (overworld_screen_transition == kTeleportEnterRight || overworld_screen_transition == kTeleportEnterLeft);
}

static bool ThroughNamedDoor(void) {
  enum { kNamedDoorTile = 0x89,
         kNamedDoorMask = 0xcf };
  return ChangesRoomSideways() && (link_tile_below & kNamedDoorMask) == kNamedDoorTile;
}

/* The way in at a side door of its own: right or left, or none. */
static uint8 Arrival(void) {
  bool arrives = ThroughNamedDoor() || (ChangesRoomSideways() && GbaAlttp_ArrivesBesideCorridor());
  return arrives ? overworld_screen_transition : kNoArrival;
}

/* The engine calls the grid neighbour of the new room the room before, also behind one of these
   doors. The room the player left is the one the new room's own door leads back to, and its
   header names it: byte 12 for its west door, byte 13 for its east door. */
uint16 GbaAlttp_RoomLeft(void) {
  enum { kWestDoorByte = 12,
         kEastDoorByte = 13,
         kBankMask = 0xff00 };
  const uint8 *header = ThroughNamedDoor() ? GbaAlttp_GetRoomHeader(dungeon_room_index) : NULL;
  uint8 door = overworld_screen_transition == kTeleportEnterRight ? kWestDoorByte : kEastDoorByte;
  /* The engine writes the low byte of the room before alone. It is a room of the same page. */
  return (dungeon_room_index & kBankMask) | (header ? header[door] : BYTE(dungeon_room_index_prev));
}

void GbaAlttp_PlaceTeleportArrival(void) {
  uint8 arrival = Arrival();
  if (arrival == kNoArrival)
    return;
  int in_by = GbaAlttp_SideDoorsStandIn();
  uint16 mouth = arrival == kTeleportEnterRight ? kTeleportWestMouthX + in_by : kTeleportEastMouthX - in_by;
  /* Anchor to the room's own column base: entering rightward the coordinate still sits in
     the 512px block west of the boundary, so masking the current position picks that block. */
  uint16 room_x = (uint16)((dungeon_room_index & 0xf) << 9);
  link_x_coord = room_x | mouth;
  /* The engine takes the room's origin from the camera, which stands at a room's edge when the
     player leaves it. In the narrow corridor it stands over him, one room short of the next. The
     item of a chest and the debris of a door are placed from this word. */
  dung_loade_bgoffs_h_copy = room_x;
}

bool GbaAlttp_TeleportArrivalHoldsPlayer(void) {
  return Arrival() != kNoArrival;
}

/* Where the player comes to a stop, as the low byte of his position. */
static uint8 StopBehindDoor(uint8 arrival) {
  int in_by = GbaAlttp_SideDoorsStandIn();
  return arrival == kTeleportEnterRight ? kTeleportWestStop + in_by : kTeleportEastStop - in_by;
}

bool GbaAlttp_TeleportLandingSnap(void) {
  uint8 arrival = Arrival();
  if (arrival == kNoArrival)
    return false;
  uint8 stop = StopBehindDoor(arrival);
  BYTE(link_x_coord) = arrival == kTeleportEnterRight ? stop - 8 : stop + 8;
  GbaAlttp_CentreOnSideDoor(stop);
  link_visibility_status = 0;
  return true;
}

bool GbaAlttp_TeleportWalkTarget(uint8 *target) {
  uint8 arrival = Arrival();
  if (arrival == kNoArrival)
    return false;
  *target = StopBehindDoor(arrival);
  return true;
}
