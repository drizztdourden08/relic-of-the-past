/* @layer core-game-hooks @kind native */
// The game hides a figure behind whole tiles, 8 pixels wide. That is right for a head behind a crown, but a cloud is
// wide: it would be cut in steps, and by the crown of a tree it stands in front of. So a thing of such tiles is looked at
// as one: where it ends on the ground above the feet, the cloud lies over it. Where it ends below, the thing hides the
// cloud, but only with its own pixels and not with the ground its tiles show beside it.
//
// Outdoors only. A room has two layers for its floors, and there the game's own order is already the right one.
#include "../game_hooks_internal.h"
#include "src/tile_detect.h"
#include "smoke_cover.h"
#include "smoke_picture.h"

enum {
  kCells = kSmoke_Side / 8 + 1,
  kPriorityBit = 0x2000,
  kMostDown = 14,  // cells a thing may reach below its last covering tile
  kFootSlack = 4,
  kMostTones = 24,
  kSpecialAreas = 0x80,
};

typedef struct Cell {
  uint16 word;
  uint8 thing;  // 0 none, else the number of the thing it belongs to
} Cell;

static Cell s_cells[kCells][kCells];
static uint8 s_is_over[256];
static uint16 s_tones[kMostTones];
static int s_tone_count;

// The tile word at |x| (in tiles) and |y| (in pixels), read as Overworld_GetTileAttributeAtLocation does.
static uint16 WordAt(uint16 x, uint16 y) {
  uint16 at = ((y - overworld_offset_base_y) & overworld_offset_mask_y) * 8;
  at |= (x - overworld_offset_base_x) & overworld_offset_mask_x;
  at = overworld_tileattr[at >> 1] * 4;
  return GetMap16toMap8Table()[at | (y & 8) >> 2 | (x & 1)];
}

static bool IsStanding(uint16 x, uint16 y) {
  const uint8 attribute = Overworld_GetTileAttributeAtLocation(x, y);
  return (WordAt(x, y) & kPriorityBit) || (attribute >= 1 && attribute <= 3);
}

static void SpreadThing(int row, int column, uint8 thing) {
  if (row < 0 || column < 0 || row >= kCells || column >= kCells) return;
  Cell *cell = &s_cells[row][column];
  if (!(cell->word & kPriorityBit) || cell->thing != 0) return;
  cell->thing = thing;
  SpreadThing(row - 1, column, thing);
  SpreadThing(row + 1, column, thing);
  SpreadThing(row, column - 1, thing);
  SpreadThing(row, column + 1, thing);
}

// Whether the part of a thing in |column| touches the ground above the feet.
static bool EndsAbove(const SmokeWish *wish, int left, int top, int row, int column) {
  int y = top + (row + 1) * 8;
  for (int i = 0; i < kMostDown && IsStanding((uint16)(left + column), (uint16)y); i++) y += 8;
  return y <= wish->y + kFootSlack;
}

static void JudgeThing(const SmokeWish *wish, int left, int top, uint8 thing) {
  int above = 0, below = 0;
  for (int column = 0; column < kCells; column++) {
    int last = -1;
    for (int row = 0; row < kCells; row++)
      if (s_cells[row][column].thing == thing) last = row;
    if (last < 0) continue;
    if (EndsAbove(wish, left, top, last, column)) above++;
    else below++;
  }
  s_is_over[thing] = above >= below;
}

static int ColorAt(const Ppu *ppu, uint16 word, int x, int y) {
  if (word & 0x4000) x = 7 - x;
  if (word & 0x8000) y = 7 - y;
  const uint16 *tile = &ppu->vram[(ppu->bgLayer[1].tileAdr + (word & 0x3ff) * 16 + y) & 0x7fff];
  const uint32 bits = (tile[0] | (uint32)tile[8] << 16) >> (7 - x);
  const int pixel = (bits & 1) | ((bits >> 7) & 2) | ((bits >> 14) & 4) | ((bits >> 21) & 8);
  return pixel == 0 ? -1 : ppu->cgram[((word >> 10) & 7) * 16 + pixel];
}

static bool IsGroundTone(int color) {
  for (int i = 0; i < s_tone_count; i++)
    if (s_tones[i] == color) return true;
  return false;
}

// The colors of the ground right around the feet, where nothing stands.
static void ReadGround(const Ppu *ppu, const SmokeWish *wish) {
  s_tone_count = 0;
  for (int i = 0; i < 9; i++) {
    const uint16 x = (uint16)((wish->x >> 3) + i % 3 - 1), y = (uint16)(wish->y - 4 + (i / 3 - 1) * 8);
    if (IsStanding(x, y)) continue;
    for (int at = 0; at < 64 && s_tone_count < kMostTones; at++) {
      const int color = ColorAt(ppu, WordAt(x, y), at & 7, at >> 3);
      if (color >= 0 && !IsGroundTone(color)) s_tones[s_tone_count++] = (uint16)color;
    }
  }
}

void SmokeCover_Mark(const Ppu *ppu, const SmokeWish *wish, uint8 *pixels) {
  if (player_is_indoors || overworld_screen_index >= kSpecialAreas) return;
  const int from_x = wish->x - kSmoke_FeetX, from_y = wish->y - kSmoke_FeetY, left = from_x >> 3, top = from_y & ~7;
  uint8 things = 0;
  for (int i = 0; i < kCells * kCells; i++) s_cells[i / kCells][i % kCells] = (Cell){.word = WordAt((uint16)(left + i % kCells), (uint16)(top + i / kCells * 8))};
  for (int i = 0; i < kCells * kCells; i++) {
    const Cell *cell = &s_cells[i / kCells][i % kCells];
    if (!(cell->word & kPriorityBit) || cell->thing != 0) continue;
    SpreadThing(i / kCells, i % kCells, ++things);
    JudgeThing(wish, left, top, things);
  }
  if (things == 0) return;
  ReadGround(ppu, wish);
  for (int i = 0; i < kSmoke_Side * kSmoke_Side; i++) {
    if (pixels[i] == 0) continue;
    const int x = from_x + i % kSmoke_Side, y = from_y + i / kSmoke_Side;
    const Cell *cell = &s_cells[(y - top) >> 3][(x >> 3) - left];
    if (cell->thing != 0 && (s_is_over[cell->thing] || IsGroundTone(ColorAt(ppu, cell->word, x & 7, y & 7)))) pixels[i] |= kSmoke_Over;
  }
}
