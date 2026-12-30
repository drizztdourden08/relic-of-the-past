/* @layer core-game-hooks @kind native */
// Entrances that lead elsewhere, from the seed (kSeedTables_Gate).
//
// A pair says that the door of one place leads into another place. Both are entrance numbers of the
// game's own tables, so the way in is that entrance and nothing else changes: room, music, floor and
// the door Link stands in are the ones of the place.
//
// The way out is the same pair read backwards. The game finds the exit by the number of the room Link
// leaves. Here that number becomes the room that belongs to the door, and the original exit of that
// door follows: its spot, its screen, its music. The world bit goes with it, because the game only
// flips it on a warp and never on a door.
//
// With the bit clear or no pair the answers are the vendored ones. The pairs are session state the
// host arms again from the seed. Only which doors Link has used is saved, for the maps and the tracker.
#include "game_hooks_internal.h"
#include "moved_entrances.h"
#include "save_bytes.h"
#include "minigames/seed_tables.h"
#include "src/assets.h"
#include "src/overworld.h"
#include "src/variables.h"

enum {
  kDoors = 128,
  kDarkWorldBit = 0x40,
  kNoPlace = 0xff,
};

static uint8 g_place_of_door[kDoors];
static int g_pairs;
static uint8 g_door_asked = kNoPlace;

static bool Armed(void) {
  return (enhanced_features4 & kSeedTables_Gate) != 0 && g_pairs > 0;
}

static bool IsEntrance(int entrance) {
  return entrance > 0 && entrance < kDoors && (size_t)entrance < kEntranceData_rooms_SIZE / sizeof(uint16);
}

// The area an exit of the game leads to, or -1 when the room has no exit row of its own.
static int AreaOfExit(uint16 room) {
  for (size_t i = 0; i < kExitDataRooms_SIZE / sizeof(uint16); i++)
    if (kExitDataRooms[i] == room) return kExitData_ScreenIndex[i];
  return -1;
}

EMSCRIPTEN_KEEPALIVE
void WasmClearMovedEntrances(void) {
  memset(g_place_of_door, kNoPlace, sizeof(g_place_of_door));
  g_pairs = 0;
}

// Adds one pair. Returns 0 and changes nothing when a number is no entrance or a room has no exit.
EMSCRIPTEN_KEEPALIVE
int WasmMoveEntrance(int door, int place) {
  if (!IsEntrance(door) || !IsEntrance(place)) return 0;
  if (AreaOfExit(kEntranceData_rooms[door]) < 0 || AreaOfExit(kEntranceData_rooms[place]) < 0) return 0;
  if (g_pairs == 0) WasmClearMovedEntrances();
  if (g_place_of_door[door] == kNoPlace) g_pairs++;
  g_place_of_door[door] = (uint8)place;
  return 1;
}

uint8 GameHook_EntranceBehind(uint8 door) {
  if (!Armed() || door >= kDoors || g_place_of_door[door] == kNoPlace) return door;
  g_door_asked = door;
  return g_place_of_door[door];
}

static bool DoorUsed(int door) {
  return (g_ram[SRM_DOORS_USED + (door >> 3)] >> (door & 7)) & 1;
}

static void UseDoor(int door) {
  g_ram[SRM_DOORS_USED + (door >> 3)] |= 1 << (door & 7);
}

// A follower can still keep Link outside, so the door counts once the room behind it loads.
void MovedEntrances_FrameEnd(void) {
  if (g_door_asked == kNoPlace || main_module_index != MODULE_PRE_DUNGEON) return;
  UseDoor(g_door_asked);
  g_door_asked = kNoPlace;
}

// A dungeon with several doors can be entered in one world and left in the other, also through a door
// that did not move. So the world is always the one of the door he comes out of, and a rabbit turns
// back in the light. The game does the other half itself: without the pearl the dark makes him one.
static void ComeOutInWorldOf(uint16 room) {
  int area = AreaOfExit(room);
  if (area < 0) return;
  savegame_is_darkworld = area & kDarkWorldBit;
  if (!savegame_is_darkworld && link_is_bunny_mirror) ForceNonbunnyStatus();
}

void GameHook_LeaveByMovedDoor(void) {
  if (!Armed() || main_module_index != MODULE_PRE_OVERWORLD) return;
  for (int door = 0; door < kDoors; door++) {
    int place = g_place_of_door[door];
    if (place == kNoPlace || kEntranceData_rooms[place] != dungeon_room_index) continue;
    dungeon_room_index = kEntranceData_rooms[door];
    UseDoor(door);
    break;
  }
  ComeOutInWorldOf(dungeon_room_index);
}

EMSCRIPTEN_KEEPALIVE
int WasmMovedDoorUsed(int door) {
  return IsEntrance(door) && DoorUsed(door);
}

MovedPlace MovedEntrances_Find(uint8 place) {
  MovedPlace found = {0};
  if (!Armed()) return found;
  for (int door = 0; door < kDoors; door++) {
    if (g_place_of_door[door] != place) continue;
    for (size_t i = 0; i < kExitDataRooms_SIZE / sizeof(uint16); i++) {
      if (kExitDataRooms[i] != kEntranceData_rooms[door]) continue;
      found.moved = true;
      found.known = DoorUsed(door);
      found.dark = (kExitData_ScreenIndex[i] & kDarkWorldBit) != 0;
      found.x = kExitData_XCoord[i];
      found.y = kExitData_YCoord[i];
      return found;
    }
  }
  return found;
}

uint8 GameHook_WorldAfterAgahnim(uint8 vendored) {
  return Armed() ? kDarkWorldBit : vendored;
}
