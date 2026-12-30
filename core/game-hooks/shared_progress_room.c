/* @layer core-game-hooks @kind native */
// A partner's chests and doors in the room this player stands in.
//
// The game keeps a loaded room's flags in a live copy and writes it over the saved word when the room is
// left. A flag set in the saved word alone would be lost there, and one set in the live copy alone changes a
// running scene: the boss flag stops the menu, others start a cutscene. So a partner's flags wait in a third
// place, which the game's own save adds (GameHook_SharedRoomFlags). Only what can be shown at once also goes
// into the live copy: an opened chest, lock, door, curtain or blown up wall, drawn in one frame
// (shared_progress_draw.c). The rest shows when the room is loaded again.
//
// A door has two sides, one flag word each. The game looks at the neighbour's word when it loads a room; here
// the same look is repeated while the player stands in it.
#include "game_hooks_internal.h"
#include "gba_alttp.h"
#include "shared_progress.h"
#include "src/dungeon.h"

enum {
  kChests = 6,
  kDoors = 8,
  kSavedDoors = 4,
  kChestAttr = 0x58,
  kFlagRooms = 0x140,
  kBankFirstRoom = 0x200,
  kLeftItem = 0x400,  // an item on the ground was taken, by the half of the room it lay in
  kRightItem = 0x200,
  kDoorOffset = 0x61,  // from a north or west door's place to the south or east one it leads to
};

static uint16 s_added;
static int s_room = -1;
static bool s_look;  // something changed that may open a chest or a door here

static bool HasFlags(int room) {
  return (room >= 0 && room < kFlagRooms) || (room >= kBankFirstRoom && GbaAlttp_IsBankRoom((uint16)room));
}

static bool IsLoaded(int room) {
  return player_is_indoors && main_module_index == MODULE_DUNGEON && GameHook_RoomInPlay() == room;
}

uint16 SharedRoom_Word(int room) {
  uint16 word = *SaveDungInfoFor(room);
  if (!IsLoaded(room)) return word;
  return word | (dung_savegame_state_bits >> 4) | (dung_door_opened & 0xf000) | (dung_quadrants_visited & 0xf);
}

int SharedRoom_Live(void) {
  if (!IsLoaded(GameHook_RoomInPlay())) return -1;
  return ((dung_savegame_state_bits >> 4) & 0xff0) | (dung_door_opened & 0xf000);
}

void SharedRoom_Add(int room, uint16 bits) {
  *SaveDungInfoFor(room) |= bits;
  s_look = true;
  if (!IsLoaded(room)) return;
  if (s_room != room) s_added = 0;
  s_room = room;
  s_added |= bits;
  if ((bits & kLeftItem) && SharedPickup_Remove(0)) dung_savegame_state_bits |= kLeftItem << 4;
  if ((bits & kRightItem) && SharedPickup_Remove(1)) dung_savegame_state_bits |= kRightItem << 4;
}

uint16 GameHook_SharedRoomFlags(int room) {
  return SharedProgress_Open() && room == s_room ? s_added : 0;
}

// The room's header tag that keeps its chests hidden until something is done, or -1. The list is the room
// loader's own (dungeon.c, object 19).
static int HidingTag(void) {
  for (int i = 0; i < 2; i++) {
    uint8 tag = dung_hdr_tag[i];
    if (tag == 0x27 || tag == 0x3c || tag == 0x3e || (tag >= 0x29 && tag < 0x33)) return i;
  }
  return -1;
}

static bool OpenSharedChest(uint16 bits) {
  for (int i = 0; i < kChests; i++) {
    uint16 at = dung_chest_locations[i];
    if (!(bits & (0x10 << i)) || (dung_savegame_state_bits & (0x100 << i)) || at == 0) continue;
    bool shown = dung_bg2_attr_table[(at & 0x7fff) >> 1] == kChestAttr + i;
    int tag = shown ? -1 : HidingTag();
    if (!shown && tag < 0) continue;
    if (shown) SharedDraw_OpenChest(i);
    else RoomTag_OperateChestReveal(tag);  // loaded again, the room shows an opened chest without its puzzle
    return true;
  }
  return false;
}

// The other side of door |door| of |room|: the room, and the door's number there in |out|. -1 for none.
static int Twin(int room, int door, int *out) {
  static const int8 kNext[4] = {-16, 16, -1, 1};  // north, south, west, east, as the place's low digit says
  uint8 at = (uint8)GetRoomDoorInfo(room)[door];
  int side = at & 0xf, next = side < 4 ? room + kNext[side] : -1;
  if (side >= 4 || !HasFlags(next) || (next >= kBankFirstRoom) != (room >= kBankFirstRoom)) return -1;
  if ((side == 2 && (room & 0xf) == 0) || (side == 3 && (room & 0xf) == 0xf)) return -1;
  uint8 wanted = (uint8)(side & 1 ? at - kDoorOffset : at + kDoorOffset);
  const uint16 *doors = GetRoomDoorInfo(next);
  for (int i = 0; i < kDoors && doors[i] != 0xffff; i++) {
    if ((uint8)doors[i] != wanted) continue;
    *out = i;
    return next;
  }
  return -1;
}

static int DoorCount(int room) {
  const uint16 *doors = GetRoomDoorInfo(room);
  int count = 0;
  while (count < kDoors && doors[count] != 0xffff) count++;
  return count;
}

static bool OpenSharedDoor(int room, uint16 bits) {
  for (int i = 0, count = DoorCount(room); i < count; i++) {
    uint16 bit = (uint16)(0x8000 >> i);
    bool own = i < kSavedDoors && (bits & bit);
    if (!SharedDraw_KnowsDoor(i)) continue;
    if (own) dung_door_opened |= bit;
    if (dung_door_opened_incl_adjacent & bit) continue;
    int there = 0, next = own ? -1 : Twin(room, i, &there);
    if (!own && (next < 0 || there >= kSavedDoors || !(*SaveDungInfoFor(next) & (0x8000 >> there)))) continue;
    SharedDraw_OpenDoor(i);
    return true;
  }
  return false;
}

void SharedRoom_FrameEnd(void) {
  if (!player_is_indoors || GameHook_RoomInPlay() != s_room) s_room = -1, s_added = 0;
  if (!s_look || !SharedProgress_Quiet()) return;
  if (!IsLoaded(GameHook_RoomInPlay())) {
    s_look = false;
    return;
  }
  if (nmi_load_bg_from_vram || nmi_copy_packets_flag || nmi_disable_core_updates) return;
  if (!OpenSharedChest(s_added) && !OpenSharedDoor(GameHook_RoomInPlay(), s_added)) s_look = false;
}

// The other side of door |door| (0 to 3) of |room| as room * 16 + door, or -1 when it has none that is kept.
EMSCRIPTEN_KEEPALIVE
int WasmSharedDoorTwin(int room, int door) {
  if (!SharedProgress_Open() || !HasFlags(room) || door < 0 || door >= DoorCount(room)) return -1;
  int there = 0, next = Twin(room, door, &there);
  return next < 0 || there >= kSavedDoors ? -1 : next * 16 + there;
}
