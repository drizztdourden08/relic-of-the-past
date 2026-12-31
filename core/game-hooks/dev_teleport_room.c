/* @layer core-game-hooks @kind native */
// Indoor half of the developer teleport: dungeon, house and cave rooms.
//
// A room is reached in two steps, both the game's own:
//   1. Module 6 (Module_PreDungeon) loads an entrance: room, graphics, palettes, music,
//      palace, keys, floor, sprites, camera and Link's arrival spot.
//   2. When the wanted room is another room of the same building, the warp-tile loader
//      (dungeon submodule 21) carries Link there, exactly as a warp tile does. It keeps
//      the entrance's music, palace and main tile set, which is what the game does for a
//      room reached from that entrance, and it stays inside one 256-room page.
// The caller names the entrance; WasmDevEntranceForRoom lists the entrances of a room and
// the package side picks the nearest one for a room that has none.
//
// Two details of the entrance loader are handled here. It files the overworld spot to walk
// back out to, unless a flag says the load comes from inside; the flag is set when Link is
// already indoors, so the remembered doorway survives. It sends Link to his starting room
// when follower 4 is with him or a death is pending; both are held back for the load.
#include "game_hooks_internal.h"
#include "dev_teleport.h"
#include "gba_alttp.h"
#include "handheld/bee_shop.h"
#include "src/player.h"
#include "src/tagalong.h"
#include "src/load_gfx.h"

enum { kLoadCap = 900,
       kRoomCount = 0x128,
       kSubmoduleWarp = 21,
       kFollowerStartsAtHome = 4 };

static int TableRows(void) {
  return (int)(kEntranceData_rooms_SIZE / sizeof(uint16));
}

static int EntranceCount(void) {
  return BeeShop_EntranceCount(TableRows());
}

static BeeShopEntrance EntranceAt(int entrance) {
  return BeeShop_EntranceAt(entrance, TableRows());
}

static bool IsRoom(int room) {
  return (room >= 0 && room < kRoomCount) || GbaAlttp_IsBankRoom((uint16)room) || (room == kBeeShop_Room && BeeShop_IsOpen());
}

static int LoadEntrance(int entrance, int flags) {
  DevTeleport_LeaveRoom();
  if (flags & kDevTpFlag_WorldDark) savegame_is_darkworld = 0x40;
  if (flags & kDevTpFlag_WorldLight) savegame_is_darkworld = 0;
  DevTeleport_ApplyWorld();
  uint8 follower = follower_indicator;
  if (follower == kFollowerStartsAtHome) follower_indicator = 0;
  death_var5 = player_is_indoors ? 1 : 0;
  WORD(death_var4) = 0;
  which_entrance = (uint8)entrance;
  main_module_index = MODULE_PRE_DUNGEON;
  submodule_index = 0;
  subsubmodule_index = 0;
  ZeldaRunFrame(0);
  DevTeleport_CountFrame();
  if (follower == kFollowerStartsAtHome) {
    follower_indicator = follower;
    Follower_Initialize();
  }
  return DevTeleport_RunUntilPlay(kLoadCap);
}

// What Module_PreDungeon does after it loaded the palettes: the fixed colour of a lit or
// a dark room, the colour math and the layers of the room's header, the torch background.
static void ApplyRoomLighting(void) {
  uint8 torches = dung_want_lights_out ? dung_num_lit_torches : 3;
  CGWSEL_copy = 2;
  CGADSUB_copy = dung_want_lights_out ? 0xb3 : dung_hdr_bg2_properties == 7 ? 0x32
                                           : dung_hdr_bg2_properties == 4   ? 0x62
                                                                            : 0x20;
  overworld_fixed_color_plusminus = kLitTorchesColorPlus[torches];
  Dungeon_ApproachFixedColor_variable(overworld_fixed_color_plusminus);
  Dungeon_ResetTorchBackgroundAndPlayer();
}

// Link's floor on arrival: the one an entrance of the room gives, the upper floor for a
// room that has none.
static void ApplyArrivalLayer(int room) {
  uint8 bg = 0;
  for (int i = EntranceCount() - 1; i >= 0; i--)
    if (EntranceAt(i).room == room) bg = EntranceAt(i).starting_bg;
  link_is_on_lower_level = bg >> 4;
  link_is_on_lower_level_mirror = bg & 0xf;
}

// The warp loader does not reload the room's palettes, and loading them blanks the fixed
// colour, so the palettes and then the room's lighting are applied after it.
static int WarpTo(int room) {
  Dungeon_FlagRoomData_Quadrants();
  link_speed_setting = 0;
  submodule_index = kSubmoduleWarp;
  subsubmodule_index = 0;
  BYTE(dungeon_room_index_prev) = (uint8)dungeon_room_index;
  BYTE(dungeon_room_index) = (uint8)room;
  HandleLayerOfDestination();
  int code = DevTeleport_RunUntilPlay(kLoadCap);
  if (code != kDevTp_Ok) return code;
  Dungeon_LoadPalettes();
  if (link_is_bunny) LoadGearPalettes_bunny();
  ApplyRoomLighting();
  ApplyArrivalLayer(room);
  return kDevTp_Ok;
}

// The room entrance |entrance| loads, or -1 when there is no such entrance.
EMSCRIPTEN_KEEPALIVE
int WasmDevEntranceRoom(int entrance) {
  if (!DevTeleport_Gate() || entrance < 0 || entrance >= EntranceCount()) return -1;
  uint16 room = EntranceAt(entrance).room;
  return room == kNoRoom ? -1 : room;
}

// The |nth| entrance (from 0) that loads |room|, or -1 when the room has fewer.
EMSCRIPTEN_KEEPALIVE
int WasmDevEntranceForRoom(int room, int nth) {
  if (!DevTeleport_Gate() || nth < 0) return -1;
  for (int i = 0, n = EntranceCount(); i < n; i++)
    if (EntranceAt(i).room == room && nth-- == 0) return i;
  return -1;
}

// Teleports Link into |room| through |entrance|. The entrance may load the room itself or
// another room on the same page (the high byte of the room index); a room that differs is
// reached by the warp loader. |x| and |y| are pixels from the room's top-left corner
// (0-511), -1 for the arrival spot; |facing| is 0 up, 1 down, 2 left, 3 right,
// -1 unchanged. The world is kept unless a world flag is set, and the layer is the
// loader's unless a layer flag is set. Without kDevTpFlag_Reload a call for the room Link
// is in only moves him.
EMSCRIPTEN_KEEPALIVE
int WasmDevTeleportRoom(int room, int entrance, int x, int y, int facing, int flags) {
  if (!DevTeleport_Gate()) return kDevTp_GateClosed;
  int state = DevTeleport_Begin();
  if (state != kDevTp_Ok) return DevTeleport_Report(state);
  bool same = player_is_indoors && dungeon_room_index == room && !(flags & kDevTpFlag_Reload);
  if (!IsRoom(room) || facing > 3) return DevTeleport_Report(kDevTp_BadArgument);
  if (!same) {
    int first = WasmDevEntranceRoom(entrance);
    if (first < 0 || ((first ^ room) & 0xff00)) return DevTeleport_Report(kDevTp_BadArgument);
    int code = LoadEntrance(entrance, flags);
    if (code == kDevTp_Ok && dungeon_room_index != room) code = WarpTo(room);
    if (code != kDevTp_Ok) return DevTeleport_Report(code);
  }
  return DevTeleport_Report(DevTeleport_PlaceOrSettle(x, y, facing, flags));
}
