/* @layer core-game-hooks @kind native */
// Overworld half of the developer teleport. No table is copied and no loader is redone
// by hand: the area comes up through the game's own exit path.
//
// Light and dark world screens: module 8 (the load that runs when Link walks out of a
// door) with the remembered-doorway record filled for the top-left corner of the wanted
// area. That branch of the loader (LoadCachedEntranceProperties) takes the area from the
// record and then derives graphics, palettes, size, camera limits, sprites and the bunny
// state from the area itself, so it covers every screen, with or without an exit entry.
// The area's own music is then asked for the way a screen change asks for it.
//
// Special areas: the game's own entry (Overworld_CheckSpecialSwitchArea sets these same
// bytes when Link steps on the entry tile), started from the screen the entry belongs to,
// so the record used to walk back out is the real one.
//
// Once the area is loaded, dev_teleport_place.c moves Link to the wanted position.
#include "game_hooks_internal.h"
#include "dev_teleport.h"
#include "src/player.h"

enum {
  kLoadCap = 900,
  kModulePreOverworld = 8,
  kSubmoduleSpecialEntry = 23,
  // A room index in the range the loader reads as "a doorway, use the remembered record",
  // past the rooms that shift the arrival row and clear of the rooms with their own music.
  kDoorwayRoom = 0x140,
  kSavedRooms = 0x128,
  kHomeRoom = 0x104,
  kFirstSpecialRoom = 0x180,
};

typedef struct {
  uint16 room;  // the special area, by the exit room the game gives it
  uint16 from;  // the screen its entry tile is on; a special room when it is entered from one
  uint8 dir;    // direction bits of the entry
} SpecialEntry;

static const SpecialEntry kSpecial[4] = {
  {0x180, 0x00, 8},
  {0x181, 0x2d, 2},
  {0x182, 0x0f, 8},
  {0x189, 0x182, 8},
};

// The screen that names the area |screen| is part of: member screens of a large area share
// its origin, and the origin is a multiple of one screen.
static int AreaHead(int screen) {
  int s = screen & 0x3f;
  return ((kOverworld_OffsetBaseY[s] >> 9) << 3) | (kOverworld_OffsetBaseX[s] >> 9) | (screen & 0x40);
}

static void ApplyAreaMusic(void) {
  if (savegame_is_darkworld && !link_item_moon_pearl) return;
  uint8 m = overworld_music[BYTE(overworld_screen_index)];
  sound_effect_ambient = (m >> 4) ? (m >> 4) : 5;
  if (!ZeldaIsPlayingMusicTrack(m & 0xf)) music_control = m & 0xf;
}

static int LoadArea(int screen) {
  int area = AreaHead(screen);
  uint16 bx = kOverworld_OffsetBaseX[area & 0x3f], by = kOverworld_OffsetBaseY[area & 0x3f];
  DevTeleport_LeaveRoom();
  uint16 left_room = dungeon_room_index;
  uint8 first_area = save_ow_event_info[0];
  savegame_is_darkworld = area & 0x40;
  DevTeleport_ApplyWorld();
  overworld_area_index_exit = overworld_screen_index_exit = (uint16)area;
  WORD(TM_copy_exit) = 0x16;
  BG2HOFS_copy2_exit = bx;
  BG2VOFS_copy2_exit = by;
  link_x_coord_exit = bx + 120;
  link_y_coord_exit = by + 98;
  camera_x_coord_scroll_low_exit = bx + 129;
  camera_y_coord_scroll_low_exit = by + 111;
  map16_load_src_off_exit = 0;
  overworld_unk1_exit = overworld_unk1_neg_exit = 0;
  overworld_unk3_exit = overworld_unk3_neg_exit = 0;
  ow_entrance_value = 0;
  big_rock_starting_address = 0;
  dungeon_room_index = kDoorwayRoom;
  // The area takes its sprite sheets from a table the game fills for the story stage when a file
  // is entered, so a stage set by a developer tool needs the table filled again.
  Sprite_LoadGraphicsProperties();
  main_module_index = kModulePreOverworld;
  submodule_index = 0;
  subsubmodule_index = 0;
  int code = DevTeleport_RunUntilPlay(kLoadCap);
  // The game goes on noting the quarters Link sees under the room he left. The word of kDoorwayRoom
  // would lie past the rooms, on the event byte of the first area.
  dungeon_room_index = left_room < kSavedRooms ? left_room : kHomeRoom;
  save_ow_event_info[0] = first_area;
  if (code == kDevTp_Ok) ApplyAreaMusic();
  return code;
}

static const SpecialEntry *FindSpecial(int room) {
  for (int i = 0; i < 4; i++)
    if (kSpecial[i].room == room) return &kSpecial[i];
  return NULL;
}

static int LoadSpecial(const SpecialEntry *e) {
  int code = e->from >= kFirstSpecialRoom ? LoadSpecial(FindSpecial(e->from)) : LoadArea(e->from);
  if (code != kDevTp_Ok) return code;
  dungeon_room_index = e->room;
  BYTE(overworld_screen_trans_dir_bits) = BYTE(overworld_screen_trans_dir_bits2) = link_direction = e->dir;
  WORD(byte_7E069C) = WORD(overworld_screen_transition) = DirToEnum(link_direction);
  submodule_index = kSubmoduleSpecialEntry;
  subsubmodule_index = 0;
  main_module_index = MODULE_OVERWORLD_SPECIAL_AREA;
  return DevTeleport_RunUntilPlay(kLoadCap);
}

static bool IsOnArea(int screen) {
  return !player_is_indoors && main_module_index == MODULE_OVERWORLD && overworld_screen_index == AreaHead(screen);
}

// Teleports Link to an overworld screen. |screen| is 0x00-0x3f (light world), 0x40-0x7f
// (dark world), or a special area by its exit room: 0x180, 0x181, 0x182, 0x189. A member
// screen of a large area loads the area. |x| and |y| are pixels from the top-left corner
// of the area, -1 for the loader's arrival spot; |facing| is 0 up, 1 down, 2 left,
// 3 right, -1 unchanged. The world byte follows the screen. A special area is loaded
// again on every call.
EMSCRIPTEN_KEEPALIVE
int WasmDevTeleportOverworld(int screen, int x, int y, int facing, int flags) {
  if (!DevTeleport_Gate()) return kDevTp_GateClosed;
  int state = DevTeleport_Begin();
  if (state != kDevTp_Ok) return DevTeleport_Report(state);
  const SpecialEntry *special = screen >= kFirstSpecialRoom ? FindSpecial(screen) : NULL;
  bool known = special != NULL || (screen >= 0 && screen < 0x80);
  if (!known || facing > 3) return DevTeleport_Report(kDevTp_BadArgument);
  int code = kDevTp_Ok;
  if (special != NULL)
    code = LoadSpecial(special);
  else if ((flags & kDevTpFlag_Reload) || !IsOnArea(screen))
    code = LoadArea(screen);
  if (code != kDevTp_Ok) return DevTeleport_Report(code);
  return DevTeleport_Report(DevTeleport_PlaceOrSettle(x, y, facing, flags));
}
