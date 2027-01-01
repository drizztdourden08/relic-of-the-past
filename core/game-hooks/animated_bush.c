/* @layer core-game-hooks @kind native */
// An original fan of narrow leaves. Only the upper leaves lean, keeping the stem rooted during the cycle.
#include "game_hooks_internal.h"
#include "animated_bush.h"
#include "corrected_tiles.h"
#include "handheld/looks.h"

static const char kLeaves[16][17] = {
  "................",
  ".......44.......",
  "..34...354......",
  "...543.254..44..",
  "...2543254.453..",
  ".43.254254453...",
  ".354.2543443.34.",
  "..354.254334453.",
  ".2.354.3544532..",
  ".332254343532...",
  "..2333434332344.",
  "...23334334453..",
  "....223334532...",
  ".....2223322....",
  "......12121.....",
  ".......111......",
};

// Each listed tile word occurs only in its bush block of the supplied light or dark overworld tileset.
int BushQuarter(uint16 word) {
  const uint16 tile = word & ~0x4000;
  if (tile == 0x1980 || tile == 0x0d83) return (word >> 14) & 1;
  if (tile == 0x1990 || tile == 0x0d93) return 2 + ((word >> 14) & 1);
  return -1;
}

void BushPixels(int quarter, int tick, bool held, uint8 *out) {
  static const int8 breeze[] = {0, 1, 1, 0, 0, -1, -1, 0};
  static const uint8 ground[] = {0, 9, 14, 15, 11, 12};
  static const uint8 carried[] = {0, 9, 11, 12, 15, 14};
  for (int i = 0; i < 64; i++) {
    const int y = (quarter >> 1) * 8 + i / 8;
    int phase = ((tick >> 3) + (y < 5 ? 1 : 0)) & 7;
    const int x = (quarter & 1) * 8 + i % 8 - (y < 9 ? breeze[phase] : 0);
    const char pixel = x >= 0 && x < 16 ? kLeaves[y][x] : '.';
    out[i] = pixel == '.' ? 0 : (held ? carried : ground)[pixel - '0'];
  }
}

typedef struct HeldBush { int slot; OamEnt entry; bool valid; } HeldBush;
static HeldBush s_actor[16];
static uint16 s_cells[4][16];
static int s_slots[16], s_count;
static uint16 s_words[16];
static bool s_replace;

void BushHeld_Mark(int sprite, const OamEnt *entry) {
  if (!(WasmEnvironmentSpriteParts() & 16)) return;
  const int slot = (int)(entry - oam_buf);
  if (slot >= 0 && slot < 128) s_actor[sprite] = (HeldBush){slot, *entry, true};
}

void BushHeld_Begin(Ppu *ppu) {
  bool marked[128] = {0};
  bool any = false;
  for (int k = 0; k < 16; k++) {
    HeldBush *held = &s_actor[k];
    if (!held->valid) continue;
    if (!sprite_state[k] || sprite_type[k] != 0xec || (sprite_C[k] != 2 && sprite_C[k] != 4) ||
        memcmp(&held->entry, &oam_buf[held->slot], sizeof(held->entry)) != 0) {
      held->valid = false;
      continue;
    }
    any = marked[held->slot] = true;
  }
  if (!any) return;
  s_replace = ppu->replaceActive;
  if (!s_replace) memset(ppu->oamReplaceBank, kPpuReplaceNone, sizeof(ppu->oamReplaceBank));
  for (int q = 0; q < 4; q++) {
    uint8 pixels[64];
    BushPixels(q, frame_counter, true, pixels);
    memset(s_cells[q], 0, sizeof(s_cells[q]));
    for (int i = 0; i < 64; i++)
      for (int plane = 0; plane < 4; plane++)
        s_cells[q][(plane / 2) * 8 + i / 8] |= ((pixels[i] >> plane) & 1) << (7 - i % 8 + (plane % 2) * 8);
  }
  for (int slot = 0; slot < 128 && s_count < 16; slot++) {
    if (!marked[Looks_DrawnFor(slot)] || (s_replace && ppu->oamReplaceBank[slot] != kPpuReplaceNone)) continue;
    const uint16 word = ppu->oam[slot * 2 + 1];
    s_words[s_count] = word;
    s_slots[s_count++] = slot;
    ppu->oam[slot * 2 + 1] = (word & ~0x0e00) | 0x0c00;
    ppu->oamReplaceBank[slot] = kPpuReplaceStockRow;
    for (int q = 0; q < 4; q++) ppu->oamReplaceCell[slot][q] = s_cells[q];
    ppu->replaceActive = true;
  }
}

void BushHeld_End(Ppu *ppu) {
  if (!s_count) return;
  ppu->replaceActive = s_replace;
  while (s_count) {
    int slot = s_slots[--s_count];
    ppu->oam[slot * 2 + 1] = s_words[s_count];
    ppu->oamReplaceBank[slot] = kPpuReplaceNone;
    memset(ppu->oamReplaceCell[slot], 0, sizeof(ppu->oamReplaceCell[slot]));
  }
}
