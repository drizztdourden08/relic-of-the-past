/* @layer core-game-hooks @kind native */
/**
 * Pins the camera to a room's real content span.
 *
 * The port padded some rooms' unused side columns with copies of the opposite side; original
 * hardware never scrolls there, so the padding is never seen. The extraction detects that
 * padding and stores the true camera range per room. This holds the engine's own room-bounds
 * registers to that range every frame, after game logic and before the draw, so the incremental
 * quadrant and transition adjustments cannot walk the camera onto the padding. Rooms with an
 * empty record keep fully vanilla camera behaviour, and so does every base-game room.
 *
 * The side chambers of the entrance corridor stand in the middle of their rooms' height, where no
 * quarter of a room begins, so their records hold the camera's height the same way. The engine
 * carries the vertical bounds along through a side door, so the next room gets its own back.
 */
#include "gba_alttp_internal.h"

#include "src/variables.h"
#include "src/zelda_rtl.h"

enum { kHoldsX = 1,
       kHoldsY = 2,
       kRecordBytesX = 6,
       kRecordBytesY = 10,
       kRoomRowShift = 4,
       kRoomSpanShift = 9,
       kHalfRoom = 0x100,
       kLastRow = 0x10,
       kScrollLowFromCamera = 0x77,
       kScrollBand = 2,
       kRoomMask = 0x1ff };

static uint16 RecordWord(MemBlk record, int at) {
  return (uint16)(record.ptr[at] | record.ptr[at + 1] << 8);
}

static void HoldX(uint16 cam_min, uint16 cam_max) {
  room_bounds_x.a0 = room_bounds_x.b0 = cam_min;
  room_bounds_x.a1 = room_bounds_x.b1 = cam_max;
  if ((uint16)BG2HOFS_copy2 < cam_min)
    BG2HOFS_copy2 = BG1HOFS_copy2 = BG2HOFS_copy = BG1HOFS_copy = cam_min;
  if ((uint16)BG2HOFS_copy2 > cam_max)
    BG2HOFS_copy2 = BG1HOFS_copy2 = BG2HOFS_copy = BG1HOFS_copy = cam_max;
}

/* The bounds and the two lines the player scrolls the picture at move together. While a door is
   still fading out, the picture shows the room before and stays where it is. */
static void HoldY(uint16 cam_min, uint16 cam_max) {
  if (submodule_index != 0 && !GbaAlttp_RoomChangesInBlack())
    return;
  room_bounds_y.a0 = room_bounds_y.b0 = cam_min;
  room_bounds_y.a1 = room_bounds_y.b1 = cam_max;
  uint16 camera = BG2VOFS_copy2 < cam_min ? cam_min : BG2VOFS_copy2 > cam_max ? cam_max
                                                                              : BG2VOFS_copy2;
  if (camera == BG2VOFS_copy2)
    return;
  BG2VOFS_copy2 = BG1VOFS_copy2 = BG2VOFS_copy = BG1VOFS_copy = camera;
  camera_y_coord_scroll_low = (camera & kRoomMask) + kScrollLowFromCamera;
  camera_y_coord_scroll_hi = camera_y_coord_scroll_low + kScrollBand;
}

/* A room's own bounds always differ from top to bottom, so equal ones were held by the last room. */
static void GiveBackY(void) {
  if (room_bounds_y.b0 != room_bounds_y.b1)
    return;
  uint16 top = (uint16)(dungeon_room_index >> kRoomRowShift << kRoomSpanShift);
  uint16 half = top + (link_quadrant_y ? kHalfRoom : 0);
  room_bounds_y.a0 = half;
  room_bounds_y.a1 = half + kLastRow;
  room_bounds_y.b0 = top;
  room_bounds_y.b1 = top + kHalfRoom + kLastRow;
}

void GbaAlttp_PinCameraBounds(void) {
  if (!GbaAlttp_IsPalaceActive())
    return;
  int index = GbaAlttpFindRoom(dungeon_room_index);
  if (index < 0)
    return;
  MemBlk record = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetCameraBounds), index);
  uint16 flags = record.size >= kRecordBytesX ? RecordWord(record, 0) : 0;
  if (flags & kHoldsX)
    HoldX(RecordWord(record, 2), RecordWord(record, 4));
  if ((flags & kHoldsY) && record.size >= kRecordBytesY)
    HoldY(RecordWord(record, 6), RecordWord(record, 8));
  else
    GiveBackY();
}
