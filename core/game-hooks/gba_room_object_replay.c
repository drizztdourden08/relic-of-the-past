/* @layer core-game-hooks @kind native */
/**
 * Registers the objects a baked room still needs from the engine: pots and in-room stairs.
 *
 * The cartridge keeps a short object list beside every baked map. The map carries the picture,
 * the list carries what the picture cannot: which cells are pots that lift, and which are
 * stairs that change the level the player walks on. Its loader runs that list through the same
 * object routines as the base game, and so does this one: each object goes through the
 * engine's own draw call, which counts it and records its position for the attribute pass.
 * The picture the call draws is thrown away afterwards, because the baked map is the picture.
 *
 * Only the kinds that this engine resolves inside one room are replayed. Stairs that lead to
 * another room and the water ladders stay with the room links and the water room.
 */
#include "gba_alttp_internal.h"

#include <string.h>

#include "src/variables.h"
#include "src/dungeon.h"

enum {
  kLayerBytes = 0x2000,
  kStreamHeaderBytes = 2,
  kObjectBytes = 3,
  kWordBytes = 2,
  kStreamLayers = 3,
  kListEnd = 0xffff,
  kDoorSection = 0xfff0,
  kRowPointers = 11,
  kRowPointerBytes = 3,
  kLowerLayerPage = 0x20,
  kLowerLayerIndex = 1,
};

enum {
  kStairsDownSouth = 0x31,
  kStairsSingleLevel = 0x32,
  kStairsNorthFirst = 0x1b,
  kStairsNorthSecond = 0x1c,
  kPot = 0x2f,
  kChest = 0x19,
};

/* A chest shows whether it is still hidden, closed or open, so its own picture stays. */
typedef enum ReplayPass { kPictureThrownAway,
                          kPictureKept } ReplayPass;

static uint16 g_saved_bg2[kLayerBytes / 2];
static uint16 g_saved_bg1[kLayerBytes / 2];

/** Whether the engine's own draw call for this object is one this loader wants to happen. */
static bool ObjectIsReplayed(const uint8 *object, ReplayPass pass) {
  uint16 head = WORD(object[0]);
  uint8 index = object[2];
  if ((head & 0xfc) == 0xfc) {
    index &= 0x3f;
    return pass == kPictureThrownAway && (index == kStairsDownSouth || index == kStairsSingleLevel);
  }
  if (index < 0xf8)
    return false;
  index = (uint8)((index & 7) << 4 | ((head >> 8) & 3) << 2 | (head & 3));
  if (pass == kPictureKept)
    return index == kChest;
  return index == kPot || index == kStairsNorthFirst || index == kStairsNorthSecond;
}

/** Point the engine's row table at one layer, the way its loader does between layers. */
static void SelectLayer(int layer) {
  Dungeon_PrepDoorDrawLayer();
  if (layer != kLowerLayerIndex)
    return;
  uint8 *rows = (uint8 *)&dung_line_ptrs_row0;
  for (int i = 0; i < kRowPointers; i++)
    rows[i * kRowPointerBytes + 1] += kLowerLayerPage;
}

/** Replay one layer's objects and return the offset just past its end marker. */
static size_t ReplayLayer(MemBlk stream, size_t at, ReplayPass pass) {
  bool doors = false;
  while (at + kWordBytes <= stream.size) {
    uint16 head = WORD(stream.ptr[at]);
    if (head == kListEnd)
      return at + kWordBytes;
    if (head == kDoorSection)
      doors = true;
    if (doors) {
      at += kWordBytes;
      continue;
    }
    if (at + kObjectBytes > stream.size)
      break;
    if (ObjectIsReplayed(stream.ptr + at, pass)) {
      dung_load_ptr_offs = (uint16)at;
      RoomData_DrawObject(head, stream.ptr);
    }
    at += kObjectBytes;
  }
  return stream.size;
}

static void ReplayLayers(MemBlk stream, ReplayPass pass) {
  size_t at = kStreamHeaderBytes;
  for (int layer = 0; layer < kStreamLayers; layer++) {
    SelectLayer(layer);
    at = ReplayLayer(stream, at, pass);
  }
}

void GbaAlttp_RegisterRoomObjects(uint16 room) {
  int index = GbaAlttpFindRoom(room);
  if (index < 0)
    return;
  MemBlk stream = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetRoomObjectStreams), (size_t)index);
  if (stream.size < kStreamHeaderBytes)
    return;

  /* The fill the floor overlays and the revealed staircase draw their floor cells with. */
  dung_floor_1_filler_tiles = stream.ptr[0] & 0xf0;
  dung_floor_2_filler_tiles = (uint16)((stream.ptr[0] & 0xf) << 4);

  /* The attribute pass counts its progress in the two draw indicators and, on a room
     change, starts from whatever they hold. An object draw leaves its own sizes in them. */
  uint16 saved_offset = dung_load_ptr_offs;
  uint16 saved_width = dung_draw_width_indicator;
  uint16 saved_height = dung_draw_height_indicator;
  memcpy(g_saved_bg2, dung_bg2, kLayerBytes);
  memcpy(g_saved_bg1, dung_bg1, kLayerBytes);
  ReplayLayers(stream, kPictureThrownAway);
  memcpy(dung_bg2, g_saved_bg2, kLayerBytes);
  memcpy(dung_bg1, g_saved_bg1, kLayerBytes);
  ReplayLayers(stream, kPictureKept);
  dung_load_ptr_offs = saved_offset;
  dung_draw_width_indicator = saved_width;
  dung_draw_height_indicator = saved_height;
  Dungeon_PrepDoorDrawLayer();
}
