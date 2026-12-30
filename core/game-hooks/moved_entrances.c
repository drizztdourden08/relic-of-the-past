/* @layer core-game-hooks @kind native */
// Entrances that lead elsewhere, from the seed (kSeedTables_Gate).
//
// A pair says that the door of one place leads into another place. Both are spots of the game's own
// table of doors (door_spots.h). The way in is the entrance of the other spot and nothing else changes:
// room, music, floor and the door Link stands in are the ones of the place.
//
// The way out is the same pair read backwards, and the game knows two ways out. A dungeon has an exit
// of its own, found by the number of the room Link leaves. Here that number becomes the room that
// belongs to the door, and the original exit of that door follows: its spot, its screen, its music. The
// world bit goes with it, because the game only flips it on a warp and never on a door.
// A house or a cave with one mouth has none. The game keeps the spot he came from, which is right
// already. Only what belongs to the building at that spot must come from there: how far below the door
// he stands, the open door that is drawn, the music.
//
// The game also marks rooms as visited by that number, long after Link is outside (a jump off a ledge
// does). So it gets its own number back as soon as the way out is loaded.
//
// With the bit clear or no pair the answers are the vendored ones. The pairs are session state the
// host arms again from the seed. Only which doors Link has used is saved, for the maps and the tracker.
#include "game_hooks_internal.h"
#include "seed_refusal.h"
#include "door_spots.h"
#include "moved_entrances.h"
#include "save_bytes.h"
#include "minigames/seed_tables.h"
#include "session_marks.h"
#include "src/assets.h"
#include "src/overworld.h"
#include "src/variables.h"

enum {
  kDarkWorldBit = 0x40,
  kSavedDoors = 128,
  kUnusedSpot = 76,
  kNoRoom = 0xffff,
};

static uint8 g_place_of_door[kDoorSpots];
static int g_pairs;
static SESSION_MARK uint8 g_door_asked = kNoSpot;
static SESSION_MARK uint16 g_room_left = kNoRoom;

static bool Armed(void) {
  return (enhanced_features4 & kSeedTables_Gate) != 0 && g_pairs > 0;
}

static bool IsDoor(int spot) {
  return spot >= 0 && spot < kDoorSpots && (size_t)spot < kOverworld_Entrance_Id_SIZE;
}

// The row of the exit the game keeps for a room, or -1 when the room has none of its own.
static int ExitOfRoom(uint16 room) {
  for (size_t i = 0; i < kExitDataRooms_SIZE / sizeof(uint16); i++)
    if (kExitDataRooms[i] == room) return (int)i;
  return -1;
}

static bool HasWayOut(int spot) {
  uint16 room = DoorSpot_Room(spot);
  return DoorSpot_KeepsTheWayOut(room) || ExitOfRoom(room) >= 0;
}

EMSCRIPTEN_KEEPALIVE
void WasmClearMovedEntrances(void) {
  memset(g_place_of_door, kNoSpot, sizeof(g_place_of_door));
  g_pairs = 0;
}

// Adds one pair. Returns 0 and changes nothing when a number is no door or there is no way back out.
EMSCRIPTEN_KEEPALIVE
int WasmMoveEntrance(int door, int place) {
  if (!IsDoor(door) || !IsDoor(place) || !HasWayOut(door) || !HasWayOut(place)) return SeedRefusal_Tell(kSeedTable_Entrances);
  if (g_pairs == 0) WasmClearMovedEntrances();
  if (g_place_of_door[door] == kNoSpot) g_pairs++;
  g_place_of_door[door] = (uint8)place;
  return 1;
}

static int PlaceBehind(int door) {
  bool moved = Armed() && IsDoor(door) && g_place_of_door[door] != kNoSpot;
  return moved ? g_place_of_door[door] : door;
}

uint8 GameHook_EntranceBehind(int spot) {
  int door = DoorSpot_Same(spot), place = PlaceBehind(door);
  if (place == door) return kOverworld_Entrance_Id[spot];
  g_door_asked = (uint8)door;
  return DoorSpot_Entrance(place);
}

// The save has a bit for each door but the last. That one takes the bit of a spot no door uses.
static int BitOfDoor(int door) {
  return door < kSavedDoors ? door : kUnusedSpot;
}

static bool DoorUsed(int door) {
  int bit = BitOfDoor(door);
  return (g_ram[SRM_DOORS_USED + (bit >> 3)] >> (bit & 7)) & 1;
}

static void UseDoor(int door) {
  int bit = BitOfDoor(door);
  g_ram[SRM_DOORS_USED + (bit >> 3)] |= 1 << (bit & 7);
}

static void GiveTheRoomBack(void) {
  if (g_room_left == kNoRoom || main_module_index == MODULE_PRE_OVERWORLD) return;
  dungeon_room_index = g_room_left;
  g_room_left = kNoRoom;
}

// A follower can still keep Link outside, so the door counts once the room behind it loads.
void MovedEntrances_FrameEnd(void) {
  GiveTheRoomBack();
  if (g_door_asked == kNoSpot || main_module_index != MODULE_PRE_DUNGEON) return;
  UseDoor(g_door_asked);
  g_door_asked = kNoSpot;
}

// A dungeon with several doors can be entered in one world and left in the other, also through a door
// that did not move. So the world is always the one of the door he comes out of, and a rabbit turns
// back in the light. The game does the other half itself: without the pearl the dark makes him one.
static void ComeOutInWorldOf(uint16 room) {
  int row = ExitOfRoom(room);
  if (row < 0) return;
  savegame_is_darkworld = kExitData_ScreenIndex[row] & kDarkWorldBit;
  if (!savegame_is_darkworld && link_is_bunny_mirror) ForceNonbunnyStatus();
}

static void LoadExitOf(int door) {
  g_room_left = dungeon_room_index;
  dungeon_room_index = DoorSpot_Room(door);
}

static void LeaveByTheKeptWay(void) {
  int door = DoorSpot_CameBy();
  int place = door == kNoSpot ? kNoSpot : PlaceBehind(door);
  if (place == door || DoorSpot_Room(place) != dungeon_room_index) return;
  LoadExitOf(door);
  ow_entrance_value = kEntranceData_doorSettings[DoorSpot_Entrance(door)];
}

void GameHook_LeaveByMovedDoor(void) {
  if (!Armed() || main_module_index != MODULE_PRE_OVERWORLD) return;
  if (DoorSpot_KeepsTheWayOut(dungeon_room_index)) {
    LeaveByTheKeptWay();
    return;
  }
  for (int door = 0; door < kDoorSpots; door++) {
    int place = g_place_of_door[door];
    if (place == kNoSpot || DoorSpot_Room(place) != dungeon_room_index) continue;
    LoadExitOf(door);
    UseDoor(door);
    break;
  }
  ComeOutInWorldOf(dungeon_room_index);
}

// Rooms that several doors share ask the game where he came from, to know which of them he is in. The
// answer is the area their own door stands in, so the room stays the same behind any other door.
uint8 GameHook_AreaOfPlace(uint8 vendored) {
  if (!Armed() || !player_is_indoors) return vendored;
  int door = DoorSpot_CameBy(), place = door == kNoSpot ? kNoSpot : PlaceBehind(door);
  return place == door ? vendored : DoorSpot_Area(place);
}

// The outdoor screen the place's own door stands on, or -1 while Link is in it by that door. A plain read
// for the host, which names a room that several places share by it.
EMSCRIPTEN_KEEPALIVE
int WasmGetScreenOfPlace(void) {
  if (!Armed() || !player_is_indoors) return -1;
  int door = DoorSpot_CameBy(), place = door == kNoSpot ? kNoSpot : PlaceBehind(door);
  if (place == door || DoorSpot_Room(place) != dungeon_room_index) return -1;
  uint16 x, y;
  DoorSpot_Place(place, &x, &y);
  return (DoorSpot_Area(place) & kDarkWorldBit) | (y >> 9 & 7) << 3 | (x >> 9 & 7);
}

uint8 GameHook_WorldOfPlace(uint8 vendored) {
  return GameHook_AreaOfPlace(vendored) & kDarkWorldBit;
}

EMSCRIPTEN_KEEPALIVE
int WasmMovedDoorUsed(int door) {
  return IsDoor(door) && DoorUsed(door);
}

MovedPlace MovedEntrances_Find(uint8 place) {
  MovedPlace found = {0};
  if (!Armed()) return found;
  for (int door = 0; door < kDoorSpots; door++) {
    if (g_place_of_door[door] != place) continue;
    int row = ExitOfRoom(DoorSpot_Room(door));
    found.moved = true;
    found.known = DoorUsed(door);
    found.dark = (DoorSpot_Area(door) & kDarkWorldBit) != 0;
    DoorSpot_Place(door, &found.x, &found.y);
    if (row >= 0) found.x = kExitData_XCoord[row], found.y = kExitData_YCoord[row];
    return found;
  }
  return found;
}

uint8 GameHook_WorldAfterAgahnim(uint8 vendored) {
  return Armed() ? kDarkWorldBit : vendored;
}
