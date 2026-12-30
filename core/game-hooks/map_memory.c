/* @layer core-game-hooks @kind native */
// The map memory: the facts a map needs and the save does not hold.
//
// The game remembers which quarters of a room the player was in and which doors and chests are open.
// It does not remember the outdoor screens he walked on, and three things of a room are gone once he
// leaves: that a chest appeared, that a cracked floor was opened, that a dark room was lit. Outside it
// does not remember what lay under a bush, a small rock, a grave or a tree (map_places.c). The map draws
// none of them before the player saw them, so each is kept here as one bit.
//
// Gate: kFeatures2_MapMemory. It reads the game's bytes after a frame and writes only its own span of
// the save block (save_bytes.h), so with the bit clear every byte is the unmodified game's.
//
// The order of kMapSeen is a save-file fact: the bit of an entry is its place in the list. Add at the
// end, up to SRM_MAP_SEEN_COUNT * 8 entries. The rooms are the ones with a rule `seen` in the map data
// (packages/game-data/data/maps).
#include "game_hooks_internal.h"
#include "gba_alttp.h"
#include "map_memory.h"
#include "map_places.h"
#include "save_bytes.h"

enum {
  kSeen_Chest = 0,
  kSeen_Floor = 1,
  kSeen_Light = 2,
  kSeen_Place = 3,
};

enum {
  kTile_CrackedFloor = 0x62,
  kTile_FirstChest = 0x58,
  kTile_LastChest = 0x5d,
  kRoomTiles = 0x1000,
  kSpecialAreas = 0x80,
};

// |room| is a room, and for kSeen_Place the number of the place.
typedef struct {
  uint8 kind;
  uint16 room;
} MapSeen;

static const MapSeen kMapSeen[] = {
  {kSeen_Chest, 0x09},
  {kSeen_Chest, 0x0a},
  {kSeen_Chest, 0x28},
  {kSeen_Chest, 0x2e},
  {kSeen_Chest, 0x3f},
  {kSeen_Chest, 0x46},
  {kSeen_Chest, 0x4d},
  {kSeen_Chest, 0x5f},
  {kSeen_Chest, 0x66},
  {kSeen_Chest, 0x74},
  {kSeen_Chest, 0x7d},
  {kSeen_Chest, 0x7e},
  {kSeen_Chest, 0x87},
  {kSeen_Chest, 0x8d},
  {kSeen_Chest, 0xae},
  {kSeen_Chest, 0xb3},
  {kSeen_Chest, 0xb6},
  {kSeen_Chest, 0xb8},
  {kSeen_Chest, 0xc2},
  {kSeen_Chest, 0xe0},
  {kSeen_Floor, 0x1a},
  {kSeen_Floor, 0x1e},
  {kSeen_Floor, 0x3a},
  {kSeen_Floor, 0x4b},
  {kSeen_Floor, 0x65},
  {kSeen_Floor, 0x7e},
  {kSeen_Floor, 0x8c},
  {kSeen_Light, 0x00},
  {kSeen_Light, 0x0b},
  {kSeen_Light, 0x19},
  {kSeen_Light, 0x21},
  {kSeen_Light, 0x22},
  {kSeen_Light, 0x32},
  {kSeen_Light, 0x41},
  {kSeen_Light, 0x42},
  {kSeen_Light, 0x55},
  {kSeen_Light, 0x6a},
  {kSeen_Light, 0x92},
  {kSeen_Light, 0x93},
  {kSeen_Light, 0x99},
  {kSeen_Light, 0xb5},
  {kSeen_Light, 0xba},
  {kSeen_Light, 0xc0},
  {kSeen_Light, 0xd0},
  {kSeen_Light, 0xe4},
  {kSeen_Light, 0xe5},
  {kSeen_Light, 0xe6},
  {kSeen_Light, 0xe7},
  {kSeen_Light, 0xf0},
  {kSeen_Light, 0xf1},
  {kSeen_Light, 0x104},
  {kSeen_Light, 0x109},
  {kSeen_Light, 0x10a},
  {kSeen_Light, 0x29a},
  {kSeen_Light, 0x2bd},
  {kSeen_Light, 0x2e9},
  {kSeen_Light, 0x2fc},
  {kSeen_Chest, 0x287},
  {kSeen_Chest, 0x289},
  {kSeen_Place, 118},
  {kSeen_Place, 122},
  {kSeen_Place, 124},
  {kSeen_Place, 125},
  {kSeen_Place, 127},
  {kSeen_Place, 129},
  {kSeen_Place, 133},
  {kSeen_Place, kWarpPlace | 0x05},
  {kSeen_Place, kWarpPlace | 0x10},
  {kSeen_Place, kWarpPlace | 0x2f},
  {kSeen_Place, kWarpPlace | 0x30},
  {kSeen_Place, kWarpPlace | 0x33},
  {kSeen_Place, kWarpPlace | 0x35},
};

_Static_assert(countof(kMapSeen) <= SRM_MAP_SEEN_COUNT * 8, "the map memory list outgrew its save bytes");

#define map_screens (g_ram + SRM_MAP_SCREENS)
#define map_seen (g_ram + SRM_MAP_SEEN)

static bool MapMemoryOn(void) {
  return (enhanced_features2 & kFeatures2_MapMemory) != 0;
}

static bool HasBit(const uint8 *bits, int index) {
  return (bits[index >> 3] & (1 << (index & 7))) != 0;
}

static void SetBit(uint8 *bits, int index) {
  bits[index >> 3] |= 1 << (index & 7);
}

// The bit of an outdoor screen, or -1. The special areas 0x80-0x82 and 0x88-0x8a follow the two worlds
// without a gap.
static int ScreenBit(int screen) {
  if (screen < kSpecialAreas) return screen;
  int column = screen & 7;
  if (screen > 0x8a || column > 2) return -1;
  return kSpecialAreas + (screen & 8 ? 3 : 0) + column;
}

// The screen under the player. A large area keeps the index of its first screen, so its other three
// come from the position.
static int ScreenUnderPlayer(void) {
  int area = overworld_screen_index;
  if (area >= kSpecialAreas) return area;
  return (area & 0x40) | (link_y_coord >> 9 & 7) << 3 | (link_x_coord >> 9 & 7);
}

static bool TableHolds(uint8 first, uint8 last) {
  for (int i = 0; i < kRoomTiles; i++)
    if (dung_bg2_attr_table[i] >= first && dung_bg2_attr_table[i] <= last) return true;
  return false;
}

static bool ChestStands(void) {
  return TableHolds(kTile_FirstChest, kTile_LastChest);
}

static bool RoomIsLit(void) {
  return !dung_want_lights_out || hdr_dungeon_dark_with_lantern || dung_num_lit_torches != 0;
}

static bool ShownNow(uint8 kind) {
  if (kind == kSeen_Chest) return ChestStands();
  if (kind == kSeen_Floor) return !TableHolds(kTile_CrackedFloor, kTile_CrackedFloor);
  return RoomIsLit();
}

static void RememberPlaces(void) {
  for (int i = 0; i < countof(kMapSeen); i++)
    if (kMapSeen[i].kind == kSeen_Place && !HasBit(map_seen, i) && MapPlace_IsOpenNow(kMapSeen[i].room)) SetBit(map_seen, i);
}

void MapMemory_FrameEnd(void) {
  if (!MapMemoryOn() || submodule_index != 0) return;
  if (main_module_index == MODULE_OVERWORLD || main_module_index == MODULE_OVERWORLD_SPECIAL_AREA) {
    int bit = ScreenBit(ScreenUnderPlayer());
    if (bit >= 0) SetBit(map_screens, bit);
    RememberPlaces();
    return;
  }
  if (main_module_index != MODULE_DUNGEON) return;
  for (int i = 0; i < countof(kMapSeen); i++)
    if (kMapSeen[i].kind != kSeen_Place && kMapSeen[i].room == GameHook_RoomInPlay() && !HasBit(map_seen, i) && ShownNow(kMapSeen[i].kind)) SetBit(map_seen, i);
}

// ─── The snapshot the host reads ───

enum {
  kSnap_Rooms = 0x128,
  kSnap_PalaceFirst = 0x200,
  kSnap_PalaceRooms = 0x100,
  kSnap_Areas = 0x90,
  kSnap_NoRoom = 0xffff,
};

// The bit of the quarter the player stands in. Some start points mark another quarter as visited.
static uint16 QuarterUnderPlayer(void) {
  return 8 >> ((link_y_coord >> 8 & 1) << 1 | (link_x_coord >> 8 & 1));
}

// The word of a room as the game would save it now. The room the player is in holds its open doors and
// chests in work RAM until he leaves it.
static uint16 RoomWordNow(int room) {
  if (player_is_indoors && room == GameHook_RoomInPlay() && main_module_index == MODULE_DUNGEON)
    return (uint16)((dung_savegame_state_bits >> 4) | (dung_door_opened & 0xf000) | dung_quadrants_visited | QuarterUnderPlayer());
  return *SaveDungInfoFor(room);
}

// Layout, little endian: u16 room (0xffff outdoors), u8 palace byte, u8 outdoor area, u16 maps, u16
// compasses, u16 big keys, then the room words 0-0x127 and 0x200-0x2ff, the event bytes of 0x90 outdoor
// areas, SRM_MAP_SCREENS_COUNT bytes of screens, u8 count of facts and per fact u8 kind and u16 room.
// Returns 0 while the gate is clear.
EMSCRIPTEN_KEEPALIVE
int WasmMapMemory(void) {
  static uint8 buf[10 + (kSnap_Rooms + kSnap_PalaceRooms) * 2 + kSnap_Areas + SRM_MAP_SCREENS_COUNT + 1 + countof(kMapSeen) * 3];
  if (!MapMemoryOn()) return 0;
  BufW b = BufW_Init(buf);
  BufW_U16(&b, player_is_indoors ? dungeon_room_index : kSnap_NoRoom);
  BufW_U8(&b, cur_palace_index_x2);
  BufW_U8(&b, (uint8)overworld_screen_index);
  BufW_U16(&b, link_dungeon_map);
  BufW_U16(&b, link_compass);
  BufW_U16(&b, link_bigkey);
  for (int i = 0; i < kSnap_Rooms; i++) BufW_U16(&b, RoomWordNow(i));
  for (int i = 0; i < kSnap_PalaceRooms; i++)
    BufW_U16(&b, GbaAlttp_IsBankRoom(kSnap_PalaceFirst + i) ? RoomWordNow(kSnap_PalaceFirst + i) : 0);
  for (int i = 0; i < kSnap_Areas; i++) BufW_U8(&b, save_ow_event_info[i]);
  for (int i = 0; i < SRM_MAP_SCREENS_COUNT; i++) BufW_U8(&b, map_screens[i]);
  int count_at = b.at;
  BufW_U8(&b, 0);
  for (int i = 0; i < countof(kMapSeen); i++) {
    if (!HasBit(map_seen, i)) continue;
    buf[count_at]++;
    BufW_U8(&b, kMapSeen[i].kind);
    BufW_U16(&b, kMapSeen[i].room);
  }
  return (int)buf;
}
