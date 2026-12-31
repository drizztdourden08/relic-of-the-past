/* @layer core-game-hooks @kind native */
// The rooms of the block puzzle as the handheld draws them, in the game's own room objects.
//
// Read from the cartridge's maps of the rooms (0x081618d8), their doors (0x08162c28) and their hidden
// things (0x082264c8). Upstairs the hole is reached past other crystal pegs. Downstairs rails and three
// hammer pegs part the fall from the north, the pot with the switch is gone and the south door stands
// open. The two jars of magic downstairs are an option of their own.
#include "handheld.h"
#include "ice_puzzle.h"
#include "world.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"

enum {
  kObject_RailAcross = 0x5d,
  kObject_RailDown = 0x88,
  kObject_BluePegsDown = 0x92,
  kObject_OrangePegsDown = 0x93,
  kObject_Hole = 0xa4,
  kObject_BluePegsAcross = 0xb8,
  kObject_OrangePegsAcross = 0xb9,
  kObject_HammerPegs = 0xbd,
  kObject_BlockFrame = 0x5e,
  kObject_Pot = 0xfa,  // third kind of object, the rest of its number in both sizes
  kPotLow = 3,
  kObjectBytes = 3,
  kFloorBytes = 2,
  kListEnd = 0xffff,
  kDoorsFollow = 0xfff0,
  kLists = 3,
  kMaxLayout = 512,
  kDoor_SouthShut = 0x1881,
  kDoor_SouthOpen = 0x0081,
};

typedef struct {
  uint8 x, y, object, low, high;  // the size is low * 4 + high
} RoomPart;

static const RoomPart kUpperGone[] = {
  {44, 39, kObject_OrangePegsDown, 0, 2},
  {44, 53, kObject_OrangePegsDown, 0, 3},
  {42, 43, kObject_RailAcross, 1, 2},
  {42, 50, kObject_RailAcross, 1, 2},
  {42, 46, kObject_BluePegsDown, 0, 2},
  {52, 46, kObject_BluePegsDown, 0, 2},
  {44, 46, kObject_BlockFrame, 0, 0},
  {50, 48, kObject_BlockFrame, 0, 0},
  {46, 46, kObject_Hole, 0, 0},
};

static const RoomPart kUpperNew[] = {
  {44, 40, kObject_OrangePegsDown, 0, 2},
  {42, 44, kObject_RailAcross, 1, 0},
  {50, 44, kObject_RailDown, 1, 0},
  {46, 47, kObject_Hole, 0, 0},
  {44, 47, kObject_BluePegsDown, 0, 3},
  {46, 51, kObject_BluePegsAcross, 0, 2},
  {52, 51, kObject_OrangePegsAcross, 0, 3},
};

static const RoomPart kBlockGone[] = {{46, 50, kObject_Pot, kPotLow, kPotLow}};

static const RoomPart kBlockNew[] = {
  {43, 44, kObject_RailDown, 1, 0},
  {51, 44, kObject_RailDown, 1, 0},
  {37, 51, kObject_RailAcross, 0, 2},
  {51, 51, kObject_RailAcross, 0, 2},
  {45, 46, kObject_HammerPegs, 0, 2},
};

static const RoomPart kMagicPots[] = {
  {38, 56, kObject_Pot, kPotLow, kPotLow},
  {56, 56, kObject_Pot, kPotLow, kPotLow},
};

static uint8 g_layout[kMaxLayout];
static int g_length;

static void PutBytes(const uint8 *bytes, int count) {
  if (g_length + count > kMaxLayout) return;
  memcpy(&g_layout[g_length], bytes, count);
  g_length += count;
}

static void Encode(const RoomPart *part, uint8 out[kObjectBytes]) {
  out[0] = part->x << 2 | part->low;
  out[1] = part->y << 2 | part->high;
  out[2] = part->object;
}

static void PutParts(const RoomPart *parts, int count) {
  for (int i = 0; i < count; i++) {
    uint8 bytes[kObjectBytes];
    Encode(&parts[i], bytes);
    PutBytes(bytes, kObjectBytes);
  }
}

static bool IsOneOf(const uint8 *object, const RoomPart *parts, int count) {
  for (int i = 0; i < count; i++) {
    uint8 bytes[kObjectBytes];
    Encode(&parts[i], bytes);
    if (memcmp(bytes, object, kObjectBytes) == 0) return true;
  }
  return false;
}

static const uint8 *CopyDoors(const uint8 *from, bool opens_south) {
  for (;; from += sizeof(uint16)) {
    uint16 door = WORD(from[0]);
    if (opens_south && door == kDoor_SouthShut) door = kDoor_SouthOpen;
    PutBytes((const uint8 *)&door, sizeof(door));
    if (door == kListEnd) return from + sizeof(uint16);
  }
}

static const uint8 *CopyObjects(const uint8 *from, const RoomPart *gone, int gone_count) {
  for (; WORD(from[0]) != kListEnd && WORD(from[0]) != kDoorsFollow; from += kObjectBytes)
    if (!IsOneOf(from, gone, gone_count)) PutBytes(from, kObjectBytes);
  return from;
}

const uint8 *GameHook_HandheldRoom(int room, const uint8 *layout) {
  bool is_block_room = room == kIce_BlockRoom;
  bool puzzle = Handheld(kHandheld_IcePuzzle) != 0, jars = is_block_room && Handheld(kHandheld_MoreIceMagic) != 0;
  if ((!is_block_room && room != kIce_UpperRoom) || (!puzzle && !jars)) return layout;
  const RoomPart *gone = is_block_room ? kBlockGone : kUpperGone;
  int gone_count = is_block_room ? countof(kBlockGone) : countof(kUpperGone);
  g_length = 0;
  PutBytes(layout, kFloorBytes);
  layout += kFloorBytes;
  for (int list = 0; list < kLists; list++) {
    layout = CopyObjects(layout, gone, puzzle ? gone_count : 0);
    if (list == 0 && puzzle && is_block_room) PutParts(kBlockNew, countof(kBlockNew));
    if (list == 0 && puzzle && !is_block_room) PutParts(kUpperNew, countof(kUpperNew));
    if (list == 0 && jars) PutParts(kMagicPots, countof(kMagicPots));
    layout = CopyDoors(layout, puzzle && is_block_room);
  }
  return g_layout;
}
