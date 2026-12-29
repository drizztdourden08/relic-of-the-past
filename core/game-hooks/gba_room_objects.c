/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"

#include "src/variables.h"
#include "src/assets.h"
#include "src/dungeon.h"

/**
 * What the cartridge keeps per room beside its baked map: the layout and the stair doors.
 *
 * A baked room's picture already holds every object, but the engine learns two things from
 * the object pass, which the baked path never runs. The first is the layout byte: it says
 * which quarters of the room the camera treats as one, and so where the picture scrolls freely
 * and where it stops and slides over in one move. The second is that a doorway is a staircase.
 * The cartridge keeps its own object list per room for both, and the supplement carries it as
 * the floor byte, the layout byte, then four bytes per object: layer and subtype, id, column,
 * row.
 *
 * Up stairs come first in the engine's stair table and down stairs after them, which is the
 * order its attribute pass expects and the order a room's travel slots are numbered in.
 */

enum { kHeaderBytes = 2,
       kLayoutByte = 1,
       kLayoutMask = 0x1c,
       kFullRoomLayout = 7 << 2,
       kObjectBytes = 4,
       kWallObject = 2,
       kStairUp = 0x38,
       kStairDown = 0x39,
       kLowerLayer = 1,
       kLowerLayerFlag = 0x1000,
       kRowCells = 64,
       kStairSlots = 4 };

static MemBlk RoomRecord(uint16 room) {
  int index = GbaAlttpFindRoom(room);
  if (index < 0)
    return (MemBlk){0, 0};
  return FindIndexInMemblk(GbaAlttpAsset(kGbaAssetRoomObjects), (size_t)index);
}

uint8 GbaAlttp_BakedRoomLayout(uint16 room) {
  MemBlk record = RoomRecord(room);
  return record.size >= kHeaderBytes ? record.ptr[kLayoutByte] & kLayoutMask : kFullRoomLayout;
}

static int AddStairs(MemBlk record, uint8 wanted, int count) {
  for (size_t at = kHeaderBytes; at + kObjectBytes <= record.size && count < kStairSlots; at += kObjectBytes) {
    const uint8 *object = record.ptr + at;
    if ((object[0] & 0xf) != kWallObject || object[1] != wanted)
      continue;
    uint16 cell = (uint16)(object[3] * kRowCells + object[2] - kRowCells);
    dung_inter_starcases[count++] = cell | ((object[0] >> 4) == kLowerLayer ? kLowerLayerFlag : 0);
  }
  return count;
}

void GbaAlttp_RegisterBakedStairs(uint16 room) {
  MemBlk record = RoomRecord(room);
  uint16 ups = (uint16)(AddStairs(record, kStairUp, 0) * 2);
  uint16 all = (uint16)(AddStairs(record, kStairDown, ups / 2) * 2);
  dung_num_wall_upnorth_spiral_stairs = ups;
  dung_num_wall_upnorth_spiral_stairs_2 = ups;
  dung_num_inter_room_upnorth_straight_stairs = ups;
  dung_num_inter_room_upsouth_straight_stairs = ups;
  dung_num_inter_room_southdown_stairs = ups;
  dung_num_wall_downnorth_spiral_stairs = all;
  dung_num_wall_downnorth_spiral_stairs_2 = all;
  dung_num_inter_room_downnorth_straight_stairs = all;
  dung_num_inter_room_downsouth_straight_stairs = all;
}
