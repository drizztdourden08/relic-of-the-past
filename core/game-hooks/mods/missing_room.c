/* @layer core-game-hooks @kind native */
// Rooms that a mod brought along and that are gone now.
//
// A save state holds the number of the room the player stands in, and the number of the entrance he came
// by. When the mod was taken away since, the game's own table has only rubbish under that number, and the
// loader can run into its own checks and stop the core. The same goes for a stair or a door of a room that
// is still in play from before.
//
// So a room without data is loaded as an empty one, with the walls of a small house, no people, no doors
// and nothing hidden. As soon as the player could move in it, the game puts him to the starting point the
// way it does after a defeat, and what he has stays his. An entrance without data goes there at once.
//
// A profile that never gave a room to a mod keeps the game's own rubbish behind these numbers: some of it
// can be walked through, and players of glitches do. The added palace has its own numbers and its own
// answer.
#include "../game_hooks_internal.h"
#include "../handheld/bee_shop.h"
#include "missing_room.h"
#include "mod_tables.h"
#include "src/dungeon.h"

enum { kSmallHouse = 0x104,
       kModule_EnterRoom = 6,
       kModule_Room = 7 };

static const uint16 kNoDoors[] = {0xffff};
static const uint8 kNoSprites[] = {0x00, 0xff};
static const uint8 kNoSecrets[] = {0xff, 0xff};

const uint8 *MissingRoom_Header(uint16 room) {
  return Mods_LostRoom(room) ? kDungeonRoomHeaders + kDungeonRoomHeadersOffs[kSmallHouse] : NULL;
}

// The loader also asks for the doors of the rooms around the one it loads, and the last rooms of the game
// have neighbours among these numbers. Only the room that is being loaded gets an answer.
const uint16 *MissingRoom_Doors(uint16 room) {
  return room == dungeon_room_index && Mods_LostRoom(room) ? kNoDoors : NULL;
}

const uint8 *MissingRoom_Sprites(uint16 room) {
  return Mods_LostRoom(room) ? kNoSprites : NULL;
}

const uint8 *MissingRoom_Secrets(uint16 room) {
  return Mods_LostRoom(room) ? kNoSecrets : NULL;
}

int GameHook_LaidOutRoom(int room) {
  return Mods_LostRoom(room) ? kSmallHouse : room;
}

static bool StandsInOne(void) {
  return main_module_index == kModule_Room && submodule_index == 0 && player_is_indoors && Mods_LostRoom(dungeon_room_index);
}

static bool EntersByOne(void) {
  return Mods_EverHadRooms() && main_module_index == kModule_EnterRoom && submodule_index == 0 && WORD(death_var4) == 0
      && which_entrance >= kEntranceData_rooms_SIZE / sizeof(uint16)
      && !(which_entrance == kBeeShop_Entrance && BeeShop_IsOpen());
}

void MissingRoom_FrameStart(void) {
  bool stands = StandsInOne();
  if (!stands && !EntersByOne()) return;
  EM_ASM({ if (Module['onModRoomGone']) Module['onModRoomGone']($0); }, dungeon_room_index);
  printf("[Mods] Room 0x%x or entrance %d is gone: to the starting point\n", dungeon_room_index, which_entrance);
  if (stands) SaveDungeonKeys();
  WORD(death_var4) = 1;
  main_module_index = kModule_EnterRoom;
  submodule_index = 0;
  subsubmodule_index = 0;
}
