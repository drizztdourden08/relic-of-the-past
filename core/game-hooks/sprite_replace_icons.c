/* @layer core-game-hooks @kind native */
// A sprite pack's items on the HUD layer: the item box and the item menu.
//
// The game draws an item there as four two-bit tiles in one of the HUD's own rows, three colors each. A pack's
// picture holds fifteen, so it cannot be a tile of that layer. Instead, before a frame is drawn, the tilemap is
// searched for the four words of every item the pack holds. Where they stand, the words are blanked for the
// length of the draw and the PPU draws the pack's four cells in their place, in colors of their own
// (PpuDrawReplacedIcons). Nothing is left in video memory: ReplaceIcons_DrawEnd puts every word back, so a
// save state and the game's own uploads see the tilemap as the game made it.
//
// A picture whose colors are already in a bank this frame shares that bank. When all sixteen are taken the
// item keeps the game's picture.
//
// The second cartridge's item colors (handheld/item_colors.c) come the same way, behind the pack's pictures.
#include "game_hooks_internal.h"
#include "handheld/item_colors.h"
#include "sprite_replace_table.h"
#include "snes/ppu.h"

enum {
  kHudLayer = 2,
  kScreenSide = 32,
  kScreenWords = kScreenSide * kScreenSide,
  kTilePixels = 8,
  kBlankWord = 0x207f,
  kTileMask = 0x3ff,
  kSources = 2,
};

typedef struct IconSource {
  const ReplaceIcon *icons;
  int count;
} IconSource;

static uint16 s_addr[kPpuReplaceIconTiles], s_word[kPpuReplaceIconTiles];
static const uint16 *s_banks[kPpuReplaceIconBanks];
static int s_bank_count, s_blanked;

static int BankOf(Ppu *ppu, const ReplaceIcon *icon) {
  for (int i = 0; i < s_bank_count; i++)
    if (memcmp(s_banks[i], icon->colors, sizeof(icon->colors)) == 0) return i;
  if (s_bank_count == kPpuReplaceIconBanks) return -1;
  s_banks[s_bank_count] = icon->colors;
  memcpy(&ppu->cgram[kPpuReplaceIconPalBase + s_bank_count * 16], icon->colors, sizeof(icon->colors));
  return s_bank_count++;
}

static bool StandsAt(const uint16 *at, const ReplaceIcon *icon) {
  return at[0] == icon->words[0] && at[1] == icon->words[1] && at[kScreenSide] == icon->words[2] && at[kScreenSide + 1] == icon->words[3];
}

static const ReplaceIcon *IconAt(const uint16 *at, const IconSource *sources) {
  for (int s = 0; s < kSources; s++)
    for (int i = 0; i < sources[s].count; i++)
      if (StandsAt(at, &sources[s].icons[i])) return &sources[s].icons[i];
  return NULL;
}

// Puts |icon| over the four tiles from |addr| on, whose top left is at pixel |x|, |y| of the tilemap.
static void Place(Ppu *ppu, const ReplaceIcon *icon, int addr, int x, int y) {
  if (ppu->replaceIconCount + 4 > kPpuReplaceIconTiles) return;
  int bank = BankOf(ppu, icon);
  if (bank < 0) return;
  for (int q = 0; q < 4; q++) {
    int n = ppu->replaceIconCount++, at = addr + (q >> 1) * kScreenSide + (q & 1);
    ppu->replaceIcon[n].cell = icon->cells[q];
    ppu->replaceIcon[n].x = (uint16)(x + (q & 1) * kTilePixels);
    ppu->replaceIcon[n].y = (uint16)(y + (q >> 1) * kTilePixels);
    ppu->replaceIcon[n].bank = (uint8)bank;
    s_addr[n] = (uint16)at;
    s_word[n] = ppu->vram[at];
    ppu->vram[at] = kBlankWord;
    s_blanked = n + 1;
  }
}

static void MarkFirstTiles(uint8 *seen, const IconSource *source) {
  for (int i = 0; i < source->count; i++) {
    uint16 word = source->icons[i].words[0];
    seen[(word & kTileMask) >> 3] |= (uint8)(1 << (word & 7));
  }
}

void ReplaceIcons_HandOver(Ppu *ppu, bool can_draw, bool open) {
  IconSource sources[kSources] = {0};
  if (open) sources[0].icons = ReplaceTable_Icons(&sources[0].count);
  sources[1].icons = ItemColors_Icons(&sources[1].count);
  ppu->replaceIconCount = 0;
  s_bank_count = 0;
  if (!can_draw || sources[0].count + sources[1].count == 0 || ppu->mode != 1) return;
  uint8 seen[(kTileMask + 1) / 8] = {0};
  for (int s = 0; s < kSources; s++) MarkFirstTiles(seen, &sources[s]);

  const BgLayer *bg = &ppu->bgLayer[kHudLayer];
  int across = bg->tilemapWider ? 2 : 1, screens = across * (bg->tilemapHigher ? 2 : 1);
  for (int screen = 0; screen < screens; screen++) {
    int base = (bg->tilemapAdr + screen * kScreenWords) & 0x7fff;
    int left = (screen % across) * kScreenSide, top = (screen / across) * kScreenSide;
    for (int row = 0; row < kScreenSide - 1; row++) {
      for (int col = 0; col < kScreenSide - 1; col++) {
        int addr = base + row * kScreenSide + col, tile = ppu->vram[addr] & kTileMask;
        if (!(seen[tile >> 3] >> (tile & 7) & 1)) continue;
        const ReplaceIcon *icon = IconAt(&ppu->vram[addr], sources);
        if (icon != NULL) Place(ppu, icon, addr, (left + col) * kTilePixels, (top + row) * kTilePixels);
      }
    }
  }
}

void ReplaceIcons_DrawEnd(Ppu *ppu) {
  for (int i = s_blanked - 1; i >= 0; i--) ppu->vram[s_addr[i]] = s_word[i];
  s_blanked = 0;
}
