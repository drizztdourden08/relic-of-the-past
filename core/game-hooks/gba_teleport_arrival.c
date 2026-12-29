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
 */
enum {
  kTeleportEnterRight = 2,
  kTeleportEnterLeft = 3,
  kTeleportWestMouthX = 3 * 8,
  kTeleportWestStop = 0x14,
  kTeleportEastMouthX = 61 * 8,
  kTeleportEastStop = 0xdc,
};
static uint8 g_teleport_arrival;

void GbaAlttp_ArmTeleportArrival(uint8 entering_left) {
  if (!GbaAlttp_IsBakedRoomActive())
    return;
  g_teleport_arrival = entering_left ? kTeleportEnterLeft : kTeleportEnterRight;
}

/* The engine calls the grid neighbour of the new room the room before, also behind one of these
   doors. The room the player left is the one the new room's own door leads back to, and its
   header names it: byte 12 for its west door, byte 13 for its east door. */
uint16 GbaAlttp_RoomLeft(void) {
  enum { kWestDoorByte = 12,
         kEastDoorByte = 13,
         kBankMask = 0xff00 };
  const uint8 *header = g_teleport_arrival ? GbaAlttp_GetRoomHeader(dungeon_room_index) : NULL;
  uint8 door = g_teleport_arrival == kTeleportEnterRight ? kWestDoorByte : kEastDoorByte;
  /* The engine writes the low byte of the room before alone. It is a room of the same page. */
  return (dungeon_room_index & kBankMask) | (header ? header[door] : BYTE(dungeon_room_index_prev));
}

void GbaAlttp_PlaceTeleportArrival(void) {
  if (!g_teleport_arrival && GbaAlttp_ArrivesBesideCorridor())
    GbaAlttp_ArmTeleportArrival(overworld_screen_transition == kTeleportEnterLeft);
  if (!g_teleport_arrival)
    return;
  int in_by = GbaAlttp_SideDoorsStandIn();
  uint16 mouth = g_teleport_arrival == kTeleportEnterRight ? kTeleportWestMouthX + in_by : kTeleportEastMouthX - in_by;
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
  return g_teleport_arrival != 0;
}

/* Where the player comes to a stop, as the low byte of his position. */
static uint8 StopBehindDoor(void) {
  int in_by = GbaAlttp_SideDoorsStandIn();
  return g_teleport_arrival == kTeleportEnterRight ? kTeleportWestStop + in_by : kTeleportEastStop - in_by;
}

bool GbaAlttp_TeleportLandingSnap(void) {
  if (!g_teleport_arrival)
    return false;
  uint8 stop = StopBehindDoor();
  BYTE(link_x_coord) = g_teleport_arrival == kTeleportEnterRight ? stop - 8 : stop + 8;
  GbaAlttp_CentreOnSideDoor(stop);
  link_visibility_status = 0;
  return true;
}

bool GbaAlttp_TeleportWalkTarget(uint8 *target) {
  if (!g_teleport_arrival)
    return false;
  *target = StopBehindDoor();
  return true;
}

void GbaAlttp_TeleportArrivalDone(void) {
  g_teleport_arrival = 0;
}
