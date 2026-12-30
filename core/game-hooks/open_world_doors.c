/* @layer core-game-hooks @kind native */
// Open doors and the open dam (kOpenWorld_Doors, kOpenWorld_Dam), and the dam a seed keeps open.
//
// A door is one entry of the room's object list. Its type decides how it is drawn, what its tiles do
// and which routines look for it, so giving a shut door the type of a plain doorway is the whole rule:
// it is drawn open, it is walked through, and the routines that lock, shut and open doors by type no
// longer find it. Nothing about it is stored in the save.
//
// Two kinds cannot change their type. The masks over a staircase are drawn as nothing once their door
// counts as opened, and the wall that a blast takes down is drawn as a wide gap. Both read the same
// bit, so that bit is set for them as the room loads.
#include "game_hooks_internal.h"
#include "events/event_ids.h"
#include "minigames/seed_tables.h"
#include "src/dungeon.h"

enum {
  kDamAreaLight = 0x3b,
  kDamAreaDark = 0x7b,
  kDamOverlay = 0x20,
  kDamRoom = 0x10b,
  kDamLeverPulled = 0x80,
  kFloodedRoom = 0x28,
  kFloodedByDam = 0x100,
};

static bool IsStaircaseMask(uint8 door_type) {
  return door_type >= kDoorType_StairMaskLocked0 && door_type <= kDoorType_StairMaskLocked3;
}

static bool IsShut(uint8 door_type) {
  if (door_type < kDoorType_ShuttersTwoWay)
    return false;
  if (door_type == kDoorType_RegularDoor33 || door_type == kDoorType_WarpRoomDoor)
    return false;
  return true;
}

uint8 GameHook_OpenDoorType(uint8 door_type) {
  if (!OpenWorld_On(kOpenWorld_Doors) || !IsShut(door_type))
    return door_type;
  if (IsStaircaseMask(door_type) || door_type == kDoorType_LgExplosion) {
    dung_door_opened_incl_adjacent |= 0x8000 >> (dung_cur_door_idx >> 1 & 7);
    return door_type;
  }
  return door_type >= kDoorType_RegularDoor33 ? kDoorType_RegularDoor33 : kDoorType_Regular;
}

// The game shuts the dam at every change of area and every flight, so a player has to go from the lever to
// the lake at once. In a seed the lake can lie many areas from the lever, or the lever behind another door
// altogether, and the seed counts on a lever that was pulled once. So a seed keeps it: the event of the lever
// is in the file, and as long as it is, the dam opens again right after it was shut.
static bool SeedKeepsDamOpen(void) {
  bool seed = (enhanced_features4 & kSeedTables_Gate) != 0 || GrantSeamOpen();
  return seed && GameHook_HasEvent(kEvent_FloodgatePulled);
}

void GameHook_KeepDamOpen(void) {
  if (!OpenWorld_On(kOpenWorld_Dam) && !SeedKeepsDamOpen())
    return;
  save_ow_event_info[kDamAreaLight] |= kDamOverlay;
  save_ow_event_info[kDamAreaDark] |= kDamOverlay;
  save_dung_info[kDamRoom] |= kDamLeverPulled;
  save_dung_info[kFloodedRoom] |= kFloodedByDam;
}
