/* @layer core-game-hooks @kind native */
// Brings Link to a saved place through the game's own loaders: a dungeon by its entrance, the way the
// original goes on after a death, and a spot under the sky by the record of the last door, the way Link
// walks out of a house. The record is filled for the spot: scroll, camera and the part of the map.
#include "handheld.h"
#include "saving.h"
#include "saved_place.h"

#include "game_hooks_internal.h"
#include "src/dungeon.h"
#include "src/hud.h"
#include "src/load_gfx.h"
#include "src/messaging.h"
#include "src/misc.h"
#include "src/overworld.h"

enum {
  kModule_PreOverworld = 8,
  kAreaMask = 0x3f,
  kDarkWorld = 0x40,
  // A room the loader takes for a house, past the ones that shift the arrival row.
  kDoorwayRoom = 0x127,
  kScreen = 512,
  kViewWide = 256,
  kLastRow = 0x11e,  // how far a small area scrolls down
  kLinkFromLeft = 120,
  kLinkFromTop = 105,
  kCameraX = 129,
  kCameraY = 111,
  kStep = 16,
  kStepBits = 15,
  kLayers = 0x16,
  kSongBits = 0xf,
  kNoAmbient = 5,
};

static void ClearScreen(void) {
  nmi_load_bg_from_vram = 0;
  EnableForceBlank();
  EraseTileMaps_normal();
  subsubmodule_index = 0;
}

// As after a death inside: the record of the last door stays as it is, and the entrance decides.
void SavedPlace_EnterDungeon(uint8 world, uint16 entrance) {
  ClearScreen();
  savegame_is_darkworld = world;
  WORD(which_entrance) = entrance;
  WORD(death_var4) = 0;
  death_var5 = 1;
  LoadDungeonRoomRebuildHUD();
}

static int Between(int value, int least, int most) {
  return value < least ? least : value > most ? most
                                              : value;
}

static void FillRecord(uint8 area, uint16 x, uint16 y) {
  int from_x = kOverworld_OffsetBaseX[area & kAreaMask], from_y = kOverworld_OffsetBaseY[area & kAreaMask];
  int more = kOverworldMapIsSmall[area] ? 0 : kScreen;
  int right = Between(x - kLinkFromLeft - from_x, 0, kScreen - kViewWide + more);
  int down = Between(y - kLinkFromTop - from_y, 0, kLastRow + more);
  bool is_at_end = down == 0 || down == kLastRow + more;
  overworld_area_index_exit = overworld_screen_index_exit = area;
  WORD(TM_copy_exit) = kLayers;
  BG2HOFS_copy2_exit = (uint16)(from_x + right);
  BG2VOFS_copy2_exit = (uint16)(from_y + down);
  link_x_coord_exit = x;
  link_y_coord_exit = y;
  camera_x_coord_scroll_low_exit = (uint16)(from_x + right + kCameraX);
  camera_y_coord_scroll_low_exit = (uint16)(from_y + down + kCameraY);
  map16_load_src_off_exit = (uint16)((down / kStep) << 7 | (right / kStep) << 1);
  overworld_unk1_exit = (uint16)(is_at_end ? 0 : -(down & kStepBits));
  overworld_unk1_neg_exit = (uint16)-overworld_unk1_exit;
  overworld_unk3_exit = (uint16) - (right & kStepBits);
  overworld_unk3_neg_exit = (uint16)-overworld_unk3_exit;
}

static void StartSong(uint8 area) {
  Overworld_SetSongList();
  LoadOWMusicIfNeeded();
  uint8 song = overworld_music[area];
  sound_effect_ambient = (song >> 4) ? (song >> 4) : kNoAmbient;
  music_control = song & kSongBits;
}

void SavedPlace_EnterArea(uint8 area, uint16 x, uint16 y) {
  ClearScreen();
  Hud_SearchForEquippedItem();
  Hud_Rebuild();
  Hud_UpdateEquippedItem();
  savegame_is_darkworld = area & kDarkWorld;
  death_var4 = death_var5 = 0;
  player_is_indoors = 0;
  FillRecord(area, x, y);
  ow_entrance_value = 0;
  big_rock_starting_address = 0;
  dungeon_room_index = kDoorwayRoom;
  StartSong(area);
  main_module_index = kModule_PreOverworld;
  submodule_index = 0;
}
