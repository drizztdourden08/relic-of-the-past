/* @layer core-game-hooks @kind native */
// The outdoor area Link comes to next, drawn before he is there, so that the host has its light and its water
// ready: across a border, at the other end of a whirlpool, behind the door of the room he is in, or where the bird
// will set him down. The host must never show where such a way leads.
//
// The game can only draw an area into its own memory. So the memory is kept, the game's own loaders of a
// screen change draw the other area, what they made is copied out, and the memory is put back. Nothing of it
// reaches the picture or the running game. Asked for only while the host records the light.
#include "game_hooks_internal.h"
#include "corrected_tiles.h"
#include "dim_flashes.h"
#include "handheld/lighter_colors.h"
#include "light_scene.h"
#include "light_scene_tiles.h"
#include "src/load_gfx.h"

enum {
  kAreasAcross = 8,
  kWorldBit = 0x40,
  kStageAfterRain = 2,
  kSpecialAreas = 0x80,
  kModuleMap = 14,
  kMapOfBird = 10,
  kBirdLandings = 8,
  kHouse = 0x104,
  kFirstPlainRoom = 0x100,
  kFirstSpecialRoom = 0x180,
  kVramWords = 0x8000,
  kCgramWords = 256,
  // Where the two uploads of a screen change put the tiles of an area (NMI_UpdateBGChar3and4, 5and6).
  kAuxVram = 0x2c00,
  kAuxWords = 0x1000,
  kAuxStaging = 0x10000,
  kSides = 4,
  kWays = kSides + 1,  // the borders and a whirlpool
  kSprites = 16,
  kSpriteState_Active = 9,
  kSprite_Whirlpool = 0xba,
  kFirstWhirlpool = 9,  // in the tables of the bird, behind its landings
};

// Addresses of the next area's tiles, its tiles without painted shadows, tile memory and colors, its size and corrected tiles.
enum { kNext_Tiles,
       kNext_WithoutShadows,
       kNext_Vram,
       kNext_Cgram,
       kNext_IsBig,
       kNext_Corrected,
       kNext_Words };
enum { kList_Count,
       kList_Areas,
       kList_CenterX = kList_Areas + kWays,
       kList_CenterY,
       kList_Words };

static int32 s_list[kList_Words];
static uint8 s_ram[sizeof(g_ram)];
static uint16 s_vram[kVramWords];
static uint16 s_cgram[kCgramWords];
static uint16 s_kept_cgram[kCgramWords];
static uint16 s_colors_before[kCgramWords];
static uint16 s_kept_vram[kVramWords];
static uint16 s_tiles[kLightTiles_Side * kLightTiles_Side];
static int32 s_record[kNext_Words];
static CorrectedArea s_corrected;

typedef struct Side {
  int distance;
  int area;
} Side;

static bool Records(void) { return (g_light_scene_flags & kLightScene_Record) != 0; }

static bool IsInRoom(void) {
  return Records() && player_is_indoors && main_module_index == MODULE_DUNGEON && submodule_index == 0;
}

static bool IsChoosingFlight(void) {
  return Records() && !player_is_indoors && main_module_index == kModuleMap && submodule_index == kMapOfBird;
}

static bool IsOutdoors(void) {
  return Records() && !player_is_indoors && main_module_index == MODULE_OVERWORLD && submodule_index == 0 && overworld_screen_index < kSpecialAreas;
}

// A large area is named by its first screen, and its origin is that of every screen in it.
static int AreaHead(int screen) {
  return (kOverworld_OffsetBaseY[screen] >> 9) * kAreasAcross + (kOverworld_OffsetBaseX[screen] >> 9);
}

// The area across one border of the screen Link stands on, or -1 at the end of the world.
static int AreaBeside(int screen, int step_x, int step_y) {
  const int col = screen % kAreasAcross + step_x, row = screen / kAreasAcross + step_y;
  if (col < 0 || col >= kAreasAcross || row < 0 || row >= kAreasAcross) return -1;
  return AreaHead(row * kAreasAcross + col) | (overworld_screen_index & kWorldBit);
}

// The other end of the whirlpool on this area (FindPartnerWhirlpoolExit), as far away as the whirlpool is.
static Side BehindWhirlpool(void) {
  Side side = {INT32_MAX, -1};
  for (int k = 0; k < kSprites; k++) {
    if (sprite_state[k] != kSpriteState_Active || sprite_type[k] != kSprite_Whirlpool) continue;
    const int across = abs((sprite_x_hi[k] << 8 | sprite_x_lo[k]) - link_x_coord);
    const int down = abs((sprite_y_hi[k] << 8 | sprite_y_lo[k]) - link_y_coord);
    side.distance = IntMax(across, down);
  }
  if (side.distance == INT32_MAX) return side;
  for (int i = 0; i < (int)(kWhirlpoolAreas_SIZE / sizeof(uint16)); i++)
    if (kWhirlpoolAreas[i] == overworld_screen_index) side.area = kBirdTravel_ScreenIndex[i + kFirstWhirlpool];
  return side;
}

static void Insert(Side side) {
  int at = s_list[kList_Count];
  if (side.area < 0 || side.area == overworld_screen_index) return;
  for (int i = 0; i < at; i++)
    if (s_list[kList_Areas + i] == side.area) return;
  s_list[kList_Areas + at] = side.area;
  s_list[kList_Count] = at + 1;
}

// Where the door of the room leads (LoadOverworldFromDungeon), or -1 in a room without a way out. A door that a
// seed has moved leads elsewhere; then the host is late, not wrong.
static int AreaOutside(void) {
  const int room = dungeon_room_index;
  if (room != kHouse && room >= kFirstPlainRoom && room < kFirstSpecialRoom) {
    s_list[kList_CenterX] = (int16)BG2HOFS_copy2_exit + 128;
    s_list[kList_CenterY] = (int16)BG2VOFS_copy2_exit + 112;
    return overworld_area_index_exit;
  }
  for (int k = (int)(kExitDataRooms_SIZE / sizeof(uint16)) - 1; k >= 0; k--)
    if (kExitDataRooms[k] == room) {
      s_list[kList_CenterX] = (int16)kExitData_ScrollX[k] + 128;
      s_list[kList_CenterY] = (int16)kExitData_ScrollY[k] + 112;
      return kExitData_ScreenIndex[k];
    }
  return -1;
}

static int ListOne(int area) {
  if (area < 0 || area >= kSpecialAreas) return (int)(uintptr_t)s_list;
  s_list[kList_Areas] = area;
  s_list[kList_Count] = 1;
  return (int)(uintptr_t)s_list;
}

// The areas Link may come to next, the one he reaches first in front: a count and up to five areas.
EMSCRIPTEN_KEEPALIVE
int WasmNextLands(void) {
  s_list[kList_Count] = 0;
  s_list[kList_CenterX] = s_list[kList_CenterY] = -1;
  if (IsInRoom()) return ListOne(AreaOutside());
  if (IsChoosingFlight()) return ListOne(kBirdTravel_ScreenIndex[birdtravel_var1[0] & (kBirdLandings - 1)]);
  if (!IsOutdoors()) return (int)(uintptr_t)s_list;
  const int screen = (link_y_coord >> 9 & 7) * kAreasAcross + (link_x_coord >> 9 & 7);
  const int x = link_x_coord & 0x1ff, y = link_y_coord & 0x1ff;
  Side sides[kWays] = {
    {y, AreaBeside(screen, 0, -1)},
    {0x1ff - y, AreaBeside(screen, 0, 1)},
    {x, AreaBeside(screen, -1, 0)},
    {0x1ff - x, AreaBeside(screen, 1, 0)},
    BehindWhirlpool(),
  };
  const uint8 toward[kSides] = {8, 4, 2, 1};
  for (int i = 0; i < kSides; i++)
    if (link_direction & toward[i]) sides[i].distance >>= 1;
  for (int left = kWays; left > 0; left--) {
    int nearest = 0;
    for (int i = 1; i < kWays; i++)
      if (sides[i].distance < sides[nearest].distance) nearest = i;
    Insert(sides[nearest]);
    sides[nearest].distance = INT32_MAX;
  }
  return (int)(uintptr_t)s_list;
}

// What the game does to come out of a room or down from the sky: all tiles and all colors of the outdoors.
static void DrawAreaAnew(int area, bool leaving_room) {
  // The exit loader restores the door position from the room or its cached entrance.
  if (leaving_room) LoadOverworldFromDungeon();
  player_is_indoors = 0;
  BYTE(overworld_screen_index) = area;
  BYTE(overworld_area_index) = area;
  savegame_is_darkworld = area & kWorldBit;
  Overworld_LoadGFXAndScreenSize();
  InitializeTilesets();
  OverworldLoadScreensPaletteSet();
  Overworld_LoadPalettes(kOverworldBgPalettes[area], overworld_sprite_palettes[area]);
  Palette_SetOwBgColor();
  Overworld_CopyPalettesToCache();
  if (leaving_room) Overworld_DrawQuadrantsAndOverlays();
  else SomeTileMapChange();
  if (sram_progress_indicator >= kStageAfterRain) Overworld_SetFixedColAndScroll();
}

// What a screen change does to load an area, without its sprites, its sound and its way of moving.
static void DrawArea(int area) {
  BYTE(overworld_screen_index) = area;
  BYTE(overworld_area_index) = area;
  Overworld_LoadGFXAndScreenSize();
  Overworld_LoadPalettes(kOverworldBgPalettes[area], overworld_sprite_palettes[area]);
  Overworld_CopyPalettesToCache();
  Module09_LoadAuxGFX();
  SomeTileMapChange();
  if (sram_progress_indicator >= kStageAfterRain) Overworld_SetFixedColAndScroll();
}

static void KeepColors(const uint16 *shown, bool is_anew) {
  memcpy(s_cgram, shown, sizeof(s_cgram));
  for (int i = 0; i < kCgramWords; i++)
    if (is_anew || main_palette_buffer[i] != s_colors_before[i]) s_cgram[i] = LighterColors_Of(main_palette_buffer[i]);
}

// The tile memory as the area leaves it, looked at with its own colors.
static void KeepTiles(Ppu *ppu, bool is_anew) {
  if (!is_anew) memcpy(&ppu->vram[kAuxVram], &g_ram[kAuxStaging], kAuxWords * sizeof(uint16));
  memcpy(ppu->cgram, s_cgram, sizeof(s_cgram));
  memcpy(s_vram, ppu->vram, sizeof(s_vram));
  s_record[kNext_WithoutShadows] = WasmLightTilesWithoutShadows();
}

// The tiles of |area|, one of WasmNextLands, as they will be after the screen change: the address of the
// record above, or 0 while the game is busy with something else. They stay valid until the next call.
EMSCRIPTEN_KEEPALIVE
int WasmNextLandTiles(int area) {
  Ppu *ppu = g_zenv.ppu;
  const bool is_anew = IsInRoom() || IsChoosingFlight();
  if (!(is_anew || IsOutdoors()) || area < 0 || area >= kSpecialAreas || AreaHead(area & 0x3f) != (area & 0x3f)) return 0;
  memcpy(s_ram, g_ram, sizeof(s_ram));
  memcpy(s_kept_vram, ppu->vram, sizeof(s_kept_vram));
  memcpy(s_kept_cgram, ppu->cgram, sizeof(s_kept_cgram));
  memcpy(s_colors_before, main_palette_buffer, sizeof(s_colors_before));
  const uint16 *shown = DimFlashes_ShownColors(ppu);
  if (is_anew) DrawAreaAnew(area, IsInRoom());
  else DrawArea(area);
  LightTiles_Write(s_tiles);
  KeepColors(shown, is_anew);
  KeepTiles(ppu, is_anew);
  s_record[kNext_IsBig] = BYTE(overworld_area_is_big) != 0;
  const uint16 *bare = (const uint16 *)(uintptr_t)s_record[kNext_WithoutShadows];
  s_record[kNext_Corrected] = CorrectedArea_Read(&s_corrected, s_tiles, &s_vram[ppu->bgLayer[1].tileAdr], bare);
  memcpy(g_ram, s_ram, sizeof(s_ram));
  memcpy(ppu->vram, s_kept_vram, sizeof(s_kept_vram));
  memcpy(ppu->cgram, s_kept_cgram, sizeof(s_kept_cgram));
  s_record[kNext_Tiles] = (int32)(uintptr_t)s_tiles;
  s_record[kNext_Vram] = (int32)(uintptr_t)s_vram;
  s_record[kNext_Cgram] = (int32)(uintptr_t)s_cgram;
  return (int)(uintptr_t)s_record;
}
