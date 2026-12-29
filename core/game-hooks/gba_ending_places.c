/* @layer core-game-hooks @kind native */
#include "gba_ending_internal.h"

#include "src/dungeon.h"
#include "src/load_gfx.h"
#include "src/overworld.h"

/**
 * The places of the cartridge's ending: nine outdoor views, then nine boss rooms.
 *
 * Both loaders follow the cartridge's own (outdoors 0x080B8144, 0x080B8270 and its map step;
 * rooms 0x080B835C), which are the engine's credits loaders reading other tables. The engine
 * reads an exit or an entrance by number from its own tables, so each loader lets it load one of
 * its own first and then puts the cartridge's record (exit table 0x0814DB24 from record 150,
 * entrance table 0x08150EC4 from 0x98) over what that set.
 */

// The words of the cartridge's exit record.
enum { kExit_Room,
       kExit_Screen,
       kExit_ScrollX = 10,
       kExit_ScrollY,
       kExit_Y,
       kExit_X,
       kExit_CameraY,
       kExit_CameraX,
       kExit_Door = 18,
       kExit_FancyDoor };

// The words of the cartridge's entrance record.
enum { kEnt_Room,
       kEnt_BoundsY,
       kEnt_BoundsX = 5,
       kEnt_ScrollX = 9,
       kEnt_ScrollY,
       kEnt_Y,
       kEnt_X,
       kEnt_CameraY,
       kEnt_CameraX,
       kEnt_TilesFloor,
       kEnt_Palace,
       kEnt_Quadrant = 18 };

enum {
  kBorrowedEntrance = 4,
  kBossBeaten = 0x8000,
  kFirstScene_Font = 0,
};

static uint16 Clamp(int value, uint16 lo, uint16 hi) {
  return value < lo ? lo : value > hi ? hi
                                      : value;
}

// Where the map loader starts reading: the 16 pixel cell under the top left of the view, counted
// from the area's own corner. The engine keeps this per exit; the cartridge's record has no such
// word, so it is worked out from the scroll position the way the engine's own exits relate them.
static void SetMapSource(uint16 x, uint16 y) {
  uint16 rx = x - ow_scroll_vars0.xstart, ry = y - ow_scroll_vars0.ystart;
  map16_load_src_off = ((ry + 15) >> 4) * 0x80 + (rx >> 4) * 2;
  map16_load_var2 = (map16_load_src_off - 0x400 & 0xf80) >> 7;
  map16_load_dst_off = (map16_load_src_off - 0x10 & 0x3e) >> 1;
  overworld_unk1 = -ry & 15;
  overworld_unk3 = -(rx & 15);
  overworld_unk1_neg = -overworld_unk1;
  overworld_unk3_neg = -overworld_unk3;
}

static void PlaceOutdoors(int scene) {
  dungeon_room_index = GbaEnding_Word(scene, kExit_Room);
  LoadOverworldFromDungeon();
  overworld_area_index = overworld_screen_index = GbaEnding_Word(scene, kExit_Screen);
  Overworld_LoadNewScreenProperties();
  uint16 x = Clamp(GbaEnding_Word(scene, kExit_ScrollX) - kEndingViewX, ow_scroll_vars0.xstart, ow_scroll_vars0.xend);
  uint16 y = Clamp(GbaEnding_Word(scene, kExit_ScrollY) - kEndingViewY, ow_scroll_vars0.ystart, ow_scroll_vars0.yend);
  BG1HOFS_copy2 = BG2HOFS_copy2 = BG1HOFS_copy = BG2HOFS_copy = x;
  BG1VOFS_copy2 = BG2VOFS_copy2 = BG1VOFS_copy = BG2VOFS_copy = y;
  link_y_coord = GbaEnding_Word(scene, kExit_Y);
  link_x_coord = GbaEnding_Word(scene, kExit_X);
  camera_y_coord_scroll_low = GbaEnding_Word(scene, kExit_CameraY);
  camera_y_coord_scroll_hi = camera_y_coord_scroll_low - 2;
  camera_x_coord_scroll_low = GbaEnding_Word(scene, kExit_CameraX);
  camera_x_coord_scroll_hi = camera_x_coord_scroll_low - 2;
  ow_entrance_value = GbaEnding_Word(scene, kExit_Door);
  big_rock_starting_address = GbaEnding_Word(scene, kExit_FancyDoor);
  SetMapSource(x, y);
}

static void LoadOutdoorGraphics(int scene) {
  EnableForceBlank();
  EraseTileMaps_normal();
  CGWSEL_copy = 0x82;
  PlaceOutdoors(scene);
  music_control = 0;
  sound_effect_ambient = 0;
  uint8 area = BYTE(overworld_screen_index) & ~0x40;
  DecompressAnimatedOverworldTiles(area == 3 || area == 5 || area == 7 ? 0x58 : 0x5a);
  sprite_graphics_index = GbaEnding_Word(scene, kEw_SpritePack);
  InitializeTilesets();
  OverworldLoadScreensPaletteSet();
  Overworld_LoadPalettes(GetOverworldBgPalette(BYTE(overworld_screen_index)), GbaEnding_Word(scene, kEw_SpritePalette));
  hud_palette = 1;
  Palette_Load_HUD();
  if (scene == kFirstScene_Font)
    TransferFontToVRAM();
  Overworld_LoadPalettesInner();
  Overworld_SetFixedColAndScroll();
  if (BYTE(overworld_screen_index) >= 128)
    Palette_SetOwBgColor();
  BGMODE_copy = 9;
}

bool GbaEnding_LoadOverworld(int scene, int step) {
  if (step == 0) {
    LoadOutdoorGraphics(scene);
    return false;
  }
  if (step == 1) {
    Overworld_LoadOverlays2();
    music_control = 0;
    sound_effect_ambient = 0;
    return false;
  }
  Overworld_LoadAndBuildScreen();
  GbaEnding_PrepSprites(scene);
  return true;
}

static void PlaceIndoors(int scene) {
  dungeon_room_index = dungeon_room_index2 = GbaEnding_Word(scene, kEnt_Room);
  uint16 x = GbaEnding_Word(scene, kEnt_ScrollX) - kEndingViewX;
  uint16 y = GbaEnding_Word(scene, kEnt_ScrollY) - kEndingViewY;
  BG1HOFS_copy = BG2HOFS_copy = BG1HOFS_copy2 = BG2HOFS_copy2 = x;
  BG1VOFS_copy = BG2VOFS_copy = BG1VOFS_copy2 = BG2VOFS_copy2 = y;
  link_y_coord = GbaEnding_Word(scene, kEnt_Y);
  link_x_coord = GbaEnding_Word(scene, kEnt_X);
  camera_y_coord_scroll_low = GbaEnding_Word(scene, kEnt_CameraY);
  camera_y_coord_scroll_hi = camera_y_coord_scroll_low + 2;
  camera_x_coord_scroll_low = GbaEnding_Word(scene, kEnt_CameraX);
  camera_x_coord_scroll_hi = camera_x_coord_scroll_low + 2;
  uint16 *bounds_y = room_bounds_y.v, *bounds_x = room_bounds_x.v;
  for (int i = 0; i < 4; i++) {
    bounds_y[i] = GbaEnding_Word(scene, kEnt_BoundsY + i);
    bounds_x[i] = GbaEnding_Word(scene, kEnt_BoundsX + i);
  }
  main_tile_theme_index = GbaEnding_Word(scene, kEnt_TilesFloor) & 0xff;
  dung_cur_floor = GbaEnding_Word(scene, kEnt_TilesFloor) >> 8;
  BYTE(cur_palace_index_x2) = GbaEnding_Word(scene, kEnt_Palace) & 0xff;
  link_quadrant_x = GbaEnding_Word(scene, kEnt_Quadrant) >> 4 & 0xf;
  link_quadrant_y = GbaEnding_Word(scene, kEnt_Quadrant) & 0xf;
  is_standing_in_doorway = 0;
  link_is_on_lower_level = link_is_on_lower_level_mirror = 0;
}

// What the engine's room load sets for the room's own layers, with the lights on.
static void SetRoomLayers(void) {
  WORD(dung_want_lights_out) = 0;
  CGWSEL_copy = 2;
  CGADSUB_copy = dung_hdr_bg2_properties == 7 ? 0x32 : dung_hdr_bg2_properties == 4 ? 0x62
                                                                                    : 0x20;
  overworld_fixed_color_plusminus = kLitTorchesColorPlus[3];
  Dungeon_ApproachFixedColor_variable(overworld_fixed_color_plusminus);
  Dungeon_ResetTorchBackgroundAndPlayer();
}

// The walls the cast runs into, and the room's corner that sprites with fixed spots count from.
static void SetRoomGround(void) {
  Dungeon_LoadCustomTileAttr();
  Dungeon_LoadAttributeTable();
  byte_7E0FB1 = dungeon_room_index2 >> 3 & 0xfe;
  byte_7E0FB0 = (dungeon_room_index2 & 0xf) << 1;
}

void GbaEnding_LoadDungeon(int scene) {
  EnableForceBlank();
  EraseTileMaps_normal();
  WORD(which_entrance) = kBorrowedEntrance;
  Dungeon_LoadEntrance();
  PlaceIndoors(scene);
  dung_num_lit_torches = 0;
  hdr_dungeon_dark_with_lantern = 0;
  Dungeon_LoadAndDrawRoom();
  DecompressAnimatedDungeonTiles(kDungAnimatedTiles[main_tile_theme_index]);
  sprite_graphics_index = GbaEnding_Word(scene, kEw_SpritePack);
  const DungPalInfo *info = GetDungPalInfo(GbaEnding_Word(scene, kEw_SpritePalette) & 0x3f);
  palette_sp5l = info->pal2;
  palette_sp6l = info->pal3;
  misc_sprites_graphics_index = 10;
  InitializeTilesets();
  palette_sp6r_indoors = 10;
  Dungeon_LoadPalettes();
  SetRoomLayers();
  SetRoomGround();
  BGMODE_copy = 9;
  INIDISP_copy = 0;
  // The boss is there again for the scene. Only this copy of the room's word changes, not the file.
  dung_savegame_state_bits &= ~kBossBeaten;
  GbaEnding_PrepSprites(scene);
}
