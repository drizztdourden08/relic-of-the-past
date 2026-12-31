/* @layer core-game-hooks @kind native */
// A rule sends the player into a house or a room of its own.
//
// He goes the way Overworld_Entrance goes. Outside, the entrance loader notes the place he stands on, and the
// room lets him out there again. Inside, that note would be a place in a room, so the loader is told to keep
// the note it has: from a house or a cave it is the door in the world he came in by.
//
// The first house, the castle and the dungeons do not use the note. The game has a table for them, by the
// number of the room at the door. So the room behind the entrance he came in by goes into the note, with a
// height no place in the world has, and when he leaves the room of the mod the game is told he leaves that
// one. Everything stands in the game's memory, so a state keeps it.
#include "../game_hooks_internal.h"
#include "mod_enter.h"
#include "mod_tables.h"
#include "src/player.h"

enum { kModule_EnterRoom = 6,
       kModule_LeaveToWorld = 8,
       kModule_CloseCurtain = 15,
       kFirstHouse = 0x104,
       kFirstNotedRoom = 0x100,
       kEndOfNotedRooms = 0x180,
       kNoPlaceInTheWorld = 0xffff };

static bool UsesTheNote(int room) {
  return room >= kFirstNotedRoom && room < kEndOfNotedRooms && room != kFirstHouse;
}

static void NoteTheDoor(void) {
  if (UsesTheNote(dungeon_room_index)) return;
  link_y_coord_exit = kNoPlaceInTheWorld;
  link_x_coord_exit = kEntranceData_rooms[which_entrance];
}

void Mods_Enter(int entrance) {
  int entrances = (int)(kEntranceData_rooms_SIZE / sizeof(uint16));
  if (entrance < 0 || entrance >= entrances) return;
  if (player_is_indoors) {
    if (dungeon_room_index >= kEndOfNotedRooms || which_entrance >= entrances) return;
    NoteTheDoor();
    WORD(death_var5) = 1;
  }
  which_entrance = (uint16)entrance;
  link_auxiliary_state = 0;
  link_incapacitated_timer = 0;
  main_module_index = kModule_CloseCurtain;
  saved_module_for_menu = kModule_EnterRoom;
  submodule_index = 0;
  subsubmodule_index = 0;
}

void Mods_LeaveFrameStart(void) {
  if (main_module_index != kModule_LeaveToWorld || submodule_index != 0 || !player_is_indoors) return;
  if (dungeon_room_index < kFirstModRoom || dungeon_room_index >= kEndOfModRooms || link_y_coord_exit != kNoPlaceInTheWorld) return;
  dungeon_room_index = link_x_coord_exit;
}
