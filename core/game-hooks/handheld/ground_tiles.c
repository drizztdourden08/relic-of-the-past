/* @layer core-game-hooks @kind native */
// Tiles of the ground that only the picture knows.
//
// The map in memory stays the original one, so nothing the game computes moves. Before a picture is
// drawn the tiles go into the picture unit's own map, and into the larger one of a wide view; after it
// both are put back. A place changes only while every one of its tiles still is the original one.
//
// The broken bridge (area 0x5d) and the lips beside the graves (area 0x14) are read from the cartridge's
// maps of the areas (0x0814fcc0). All of the tiles stand in the original's own sets for these areas.
#include "handheld.h"
#include "world.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"
#include "snes/ppu.h"

enum {
  kMaxTiles = 12,
  kTile = 8,
  kGroundLayer = 1,
  kViewSlack = 2,
  kViewTiles = 34,
  kLastArea = 0x80,
  kDarkWorld = 0x40,
};

typedef struct {
  uint8 option, dark, rows, columns;
  uint16 x, y;  // in 8 px tiles from the corner of the world
  uint16 was[kMaxTiles], now[kMaxTiles];
} GroundPatch;

static const GroundPatch kPatches[] = {
  {kHandheld_BrokenBridge, kDarkWorld, 4, 3, 5 * 64 + 42, 3 * 64 + 4, {0xc9f2, 0x4864, 0x884e, 0x49f2, 0x4874, 0x084e, 0xc9f2, 0x4864, 0x884e, 0x49f2, 0x4874, 0x084e}, {0x0921, 0x4921, 0x4921, 0x4995, 0x092a, 0x092a, 0xc995, 0x092a, 0x092a, 0x0921, 0x4921, 0x4921}},
  {kHandheld_GraveJump, 0, 1, 2, 4 * 64 + 48, 2 * 64 + 27, {0x088b, 0x15db}, {0x09dd, 0x09dd}},
  {kHandheld_GraveJump, 0, 1, 2, 4 * 64 + 54, 2 * 64 + 27, {0x088b, 0x15db}, {0x09dd, 0x09dd}},
};

typedef struct {
  uint16 *at, was;
} DrawnTile;

static DrawnTile g_drawn[countof(kPatches) * kMaxTiles * 2];
static int g_drawn_count;

static uint16 *ScreenTile(Ppu *ppu, int x, int y) {
  int left = BG2HOFS_copy2 / kTile - kViewSlack, top = BG2VOFS_copy2 / kTile - kViewSlack;
  if (x < left || x >= left + kViewTiles + 2 * kViewSlack || y < top || y >= top + kViewTiles + 2 * kViewSlack) return NULL;
  int place = (y & 32) << 6 | (x & 32) << 5 | (y & 31) << 5 | (x & 31);
  return &ppu->vram[(ppu->bgLayer[kGroundLayer].tilemapAdr + place) & 0x7fff];
}

static uint16 *WideTile(Ppu *ppu, int x, int y) {
  BgLayer *ground = &ppu->bgLayer[kGroundLayer];
  if (!ground->useWorld) return NULL;
  int column = x - ((BG2HOFS_copy2 & ~0x3ff) - ground->worldOffX) / kTile;
  int row = y - ((BG2VOFS_copy2 & ~0x3ff) - ground->worldOffY) / kTile;
  if (column < 0 || row < 0 || column >= ground->worldW || row >= ground->worldH) return NULL;
  return &ground->world[row * ground->worldW + column];
}

typedef uint16 *TileFinder(Ppu *ppu, int x, int y);

static void Draw(Ppu *ppu, const GroundPatch *patch, TileFinder *find) {
  uint16 *tiles[kMaxTiles];
  int count = patch->rows * patch->columns;
  for (int i = 0; i < count; i++) {
    tiles[i] = find(ppu, patch->x + i % patch->columns, patch->y + i / patch->columns);
    if (tiles[i] == NULL || *tiles[i] != patch->was[i]) return;
  }
  for (int i = 0; i < count; i++) {
    g_drawn[g_drawn_count++] = (DrawnTile){tiles[i], *tiles[i]};
    *tiles[i] = patch->now[i];
  }
}

void GameHook_GroundTilesBegin(Ppu *ppu) {
  g_drawn_count = 0;
  if (player_is_indoors || overworld_screen_index >= kLastArea) return;
  for (int i = 0; i < countof(kPatches); i++) {
    if (!Handheld(kPatches[i].option) || (overworld_screen_index & kDarkWorld) != kPatches[i].dark) continue;
    Draw(ppu, &kPatches[i], ScreenTile);
    Draw(ppu, &kPatches[i], WideTile);
  }
}

void GameHook_GroundTilesEnd(void) {
  while (g_drawn_count > 0) {
    g_drawn_count--;
    *g_drawn[g_drawn_count].at = g_drawn[g_drawn_count].was;
  }
}
