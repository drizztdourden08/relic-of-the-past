/* @layer core-game-hooks @kind native */
// The outdoor area Link walks into next, drawn before he goes there, so that the host has its light and its
// water ready when the picture starts to slide.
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
  kVramWords = 0x8000,
  kCgramWords = 256,
  // Where the two uploads of a screen change put the tiles of an area (NMI_UpdateBGChar3and4, 5and6).
  kAuxVram = 0x2c00,
  kAuxWords = 0x1000,
  kAuxStaging = 0x10000,
  kSides = 4,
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
       kList_Words = kList_Areas + kSides };

static int32 s_list[kList_Words];
static uint8 s_ram[sizeof(g_ram)];
static uint16 s_vram[kVramWords];
static uint16 s_cgram[kCgramWords];
static uint16 s_kept_cgram[kCgramWords];
static uint16 s_colors_before[kCgramWords];
static uint16 s_aux[kAuxWords];
static uint16 s_tiles[kLightTiles_Side * kLightTiles_Side];
static int32 s_record[kNext_Words];
static CorrectedArea s_corrected;

typedef struct Side {
  int distance;
  int area;
} Side;

static bool IsOutdoors(void) {
  return (g_light_scene_flags & kLightScene_Record) && !player_is_indoors && main_module_index == MODULE_OVERWORLD
      && submodule_index == 0 && overworld_screen_index < kSpecialAreas;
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

static void Insert(Side side) {
  int at = s_list[kList_Count];
  if (side.area < 0 || side.area == overworld_screen_index) return;
  for (int i = 0; i < at; i++)
    if (s_list[kList_Areas + i] == side.area) return;
  s_list[kList_Areas + at] = side.area;
  s_list[kList_Count] = at + 1;
}

// The areas around the screen Link stands on, the one he reaches first in front: a count and up to four areas.
EMSCRIPTEN_KEEPALIVE
int WasmNextLands(void) {
  s_list[kList_Count] = 0;
  if (!IsOutdoors()) return (int)(uintptr_t)s_list;
  const int screen = (link_y_coord >> 9 & 7) * kAreasAcross + (link_x_coord >> 9 & 7);
  const int x = link_x_coord & 0x1ff, y = link_y_coord & 0x1ff;
  Side sides[kSides] = {
    {y, AreaBeside(screen, 0, -1)},
    {0x1ff - y, AreaBeside(screen, 0, 1)},
    {x, AreaBeside(screen, -1, 0)},
    {0x1ff - x, AreaBeside(screen, 1, 0)},
  };
  const uint8 toward[kSides] = {8, 4, 2, 1};
  for (int i = 0; i < kSides; i++)
    if (link_direction & toward[i]) sides[i].distance >>= 1;
  for (int left = kSides; left > 0; left--) {
    int nearest = 0;
    for (int i = 1; i < kSides; i++)
      if (sides[i].distance < sides[nearest].distance) nearest = i;
    Insert(sides[nearest]);
    sides[nearest].distance = INT32_MAX;
  }
  return (int)(uintptr_t)s_list;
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

static void KeepColors(const Ppu *ppu) {
  memcpy(s_cgram, DimFlashes_ShownColors(ppu), sizeof(s_cgram));
  for (int i = 0; i < kCgramWords; i++)
    if (main_palette_buffer[i] != s_colors_before[i]) s_cgram[i] = LighterColors_Of(main_palette_buffer[i]);
}

static void KeepTiles(Ppu *ppu) {
  memcpy(s_vram, ppu->vram, sizeof(s_vram));
  memcpy(&s_vram[kAuxVram], &g_ram[kAuxStaging], kAuxWords * sizeof(uint16));
  memcpy(s_aux, &ppu->vram[kAuxVram], sizeof(s_aux));
  memcpy(s_kept_cgram, ppu->cgram, sizeof(s_kept_cgram));
  memcpy(&ppu->vram[kAuxVram], &s_vram[kAuxVram], sizeof(s_aux));
  memcpy(ppu->cgram, s_cgram, sizeof(s_cgram));
  s_record[kNext_WithoutShadows] = WasmLightTilesWithoutShadows();
  memcpy(&ppu->vram[kAuxVram], s_aux, sizeof(s_aux));
  memcpy(ppu->cgram, s_kept_cgram, sizeof(s_kept_cgram));
}


// The tiles of |area|, one of WasmNextLands, as they will be after the screen change: the address of the
// record above, or 0 while the game is busy with something else. They stay valid until the next call.
EMSCRIPTEN_KEEPALIVE
int WasmNextLandTiles(int area) {
  Ppu *ppu = g_zenv.ppu;
  if (!IsOutdoors() || area < 0 || area >= kSpecialAreas || AreaHead(area & 0x3f) != (area & 0x3f)) return 0;
  memcpy(s_ram, g_ram, sizeof(s_ram));
  memcpy(s_colors_before, main_palette_buffer, sizeof(s_colors_before));
  DrawArea(area);
  LightTiles_Write(s_tiles);
  KeepColors(ppu);
  KeepTiles(ppu);
  s_record[kNext_IsBig] = BYTE(overworld_area_is_big) != 0;
  const uint16 *bare = (const uint16 *)(uintptr_t)s_record[kNext_WithoutShadows];
  s_record[kNext_Corrected] = CorrectedArea_Read(&s_corrected, s_tiles, &s_vram[ppu->bgLayer[1].tileAdr], bare);
  memcpy(g_ram, s_ram, sizeof(s_ram));
  s_record[kNext_Tiles] = (int32)(uintptr_t)s_tiles;
  s_record[kNext_Vram] = (int32)(uintptr_t)s_vram;
  s_record[kNext_Cgram] = (int32)(uintptr_t)s_cgram;
  return (int)(uintptr_t)s_record;
}
