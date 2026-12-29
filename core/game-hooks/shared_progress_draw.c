/* @layer core-game-hooks @kind native */
// Opens a chest or a door of the loaded room in one frame. The game's own opening runs an animation that stops
// play; a partner's comes while this player fights or walks, so only its last picture is drawn, with the floor
// kinds that go with it.
#include "game_hooks_internal.h"
#include "shared_progress.h"
#include "src/dungeon.h"

enum {
  kChestAttr = 0x58,
  kOpenAttr = 0x27,
  kFirstLocked = kDoorType_SmallKeyDoor,
  kLastLocked = 0x2e,
  kFullyOpen = 4,
  kCurtainTiles = 0x2958,  // dungeon.c kDoorTypeSrcData and kDoorTypeSrcData2, of the two kinds below
  kWallTopTiles = 0x2be8,
  kWallTiles = 0x2926,
  kWallToDoor = 10,  // from the wall's first column to the place its door is kept under
  kWallColumns = 22,
  kWallRows = 12,
  kWallTop = 6,
  kPageColumns = 32,  // one page of the picture memory's map
  kSound_Chest = 14,
  kSound_Door = 21,
  kSound_Opening = 27,
};

static void DrawCell(uint16 *stripe, int pos, const uint16 *tiles) {
  static const uint8 kAcross[4] = {0, 64, 1, 65};
  for (int i = 0; i < 4; i++) {
    stripe[i * 3] = Dungeon_MapVramAddr(pos + kAcross[i]);
    stripe[i * 3 + 1] = 0x100;
    stripe[i * 3 + 2] = overworld_tileattr[pos + kAcross[i]] = tiles[i];
  }
  stripe[12] = 0xffff;
}

void SharedDraw_OpenChest(int chest) {
  uint16 at = dung_chest_locations[chest];
  int pos = (at & 0x7fff) >> 1;
  bool lock = at >= 0x8000, big = !lock && dung_bg2_attr_table[pos + XY(2, 1)] == kChestAttr + chest;
  dung_savegame_state_bits |= (uint16)(0x100 << chest);
  if (big) {
    int unused;
    OpenBigChest(at, &unused);
    byte_7E0B9E = 0;
    return;
  }
  DrawCell(&vram_upload_data[vram_upload_offset >> 1], pos, SrcPtr(lock ? dung_floor_2_filler_tiles : 0x14A4));
  WORD(dung_bg2_attr_table[pos]) = WORD(dung_bg2_attr_table[pos + 64]) = lock ? 0 : kOpenAttr * 0x101;
  vram_upload_offset += 24;
  nmi_load_bg_from_vram = 1;
  sound_effect_2 = kSound_Chest;
}

// Sends |columns| x |rows| tiles of the room's map from |pos| on, one stripe a row and page.
static void SendTiles(int pos, int columns, int rows) {
  uint16 *out = &vram_upload_data[vram_upload_offset >> 1], *first = out;
  for (int y = 0; y < rows; y++) {
    for (int x = 0; x < columns;) {
      int at = pos + XY(x, y), run = kPageColumns - (at & (kPageColumns - 1));
      if (run > columns - x) run = columns - x;
      *out++ = Dungeon_MapVramAddr(at);
      *out++ = swap16((uint16)(run * 2 - 1));
      memcpy(out, &dung_bg2[at], run * sizeof(uint16));
      out += run, x += run;
    }
  }
  *out = 0xffff;
  vram_upload_offset += (uint16)((out - first) * sizeof(uint16));
  nmi_load_bg_from_vram = 1;
}

// The wall as RoomDraw_Door_ExplodingWall draws a blown up one, and the state its last explosion frame leaves.
static void OpenWall(int door) {
  int pos = (dung_door_tilemap_address[door] >> 1) - kWallToDoor;
  dung_door_tilemap_address[door] = (uint16)(pos * 2);  // each frame of the explosion moves it a column
  RoomDraw_ExplodingWallSegment(SrcPtr(kWallTopTiles), pos);
  RoomDraw_ExplodingWallSegment(SrcPtr(kWallTiles), pos + XY(0, kWallTop));
  dung_hdr_tag[dung_hdr_tag[0] != 0x20 && dung_hdr_tag[0] != 0x25 && dung_hdr_tag[0] != 0x28] = 0;
  dung_blastwall_flag_y = 1;
  quadrant_fullsize_y = 2;
  WORD(quadrant_fullsize_x_cached) = WORD(quadrant_fullsize_x);
  Door_LoadBlastWallAttr(door);
  SendTiles(pos, kWallColumns, kWallRows);
}

static void OpenCurtain(int door) {
  uint16 at = dung_door_tilemap_address[door];
  door_open_closed_counter = 0;
  dung_cur_door_idx = (uint16)(door * 2);
  RoomDraw_Object_Nx4(4, SrcPtr(kCurtainTiles), &dung_bg2[at >> 1]);
  Dungeon_LoadToggleDoorAttr_OtherEntry(door);
  Dungeon_PrepOverlayDma_nextPrep(0, at);
  nmi_copy_packets_flag = 1;
}

static void OpenLeaf(int door, uint8 type) {
  door_open_closed_counter = kFullyOpen;
  int dma = DrawDoorOpening_Step1(door, 0);
  Dungeon_PrepOverlayDma_nextPrep(dma, dung_door_tilemap_address[door]);
  Dungeon_LoadToggleDoorAttr_OtherEntry(door);
  if (type >= kDoorType_StairMaskLocked0 && type <= kDoorType_StairMaskLocked3) DrawCompletelyOpenDoor();
  nmi_copy_packets_flag = 1;
}

bool SharedDraw_KnowsDoor(int door) {
  uint8 type = door_type_and_slot[door] & 0xfe;
  return (type >= kFirstLocked && type <= kLastLocked) || type == kDoorType_Slashable || type == kDoorType_LgExplosion;
}

void SharedDraw_OpenDoor(int door) {
  uint8 type = door_type_and_slot[door] & 0xfe;
  dung_door_opened_incl_adjacent |= (uint16)(0x8000 >> door);
  sound_effect_2 = type > kLastLocked ? kSound_Opening : kSound_Door;
  if (type == kDoorType_LgExplosion) OpenWall(door);
  else if (type == kDoorType_Slashable) OpenCurtain(door);
  else OpenLeaf(door, type);
}
