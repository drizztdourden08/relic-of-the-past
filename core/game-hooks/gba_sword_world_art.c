/* @layer core-game-hooks @kind native */
/**
 * One of the four swords of a seed, lying in the world: on a shelf, on the ground, thrown up by
 * a digging spot.
 *
 * The receipt that carries it is the magic refill, so without this file the refill's jar would
 * lie there. The engine's own sword picture (receipt art 0x18) takes the jar's place, eight
 * pixels wide in the middle of a wide item, the shape every icon of a seed has.
 *
 * Its colours are the part's own (0x083BF978, gba_altar_sword.c), which no sprite row of an area
 * holds, and a shop can show several parts at once. So no row is recoloured. Each pixel takes
 * the nearest colour of one row, and the row is the one of the three every area loads for its
 * items that fits the part best. The full colours of the area are read, not the ones on screen,
 * so a fade changes nothing in the choice.
 *
 * Gate: the four ids are items only while the dungeon is offered.
 */
#include "gba_sword_parts.h"

#include "decode_slot.h"
#include "src/variables.h"

enum {
  kSwordArt = 0x18,
  kSpriteColours = 0x80,
  kItemRows = 3,
  kWideShape = 2,
  kNarrowWidth = 8,
  kMargin = (DECODE_SLOT_SIDE - kNarrowWidth) / 2,
  kChannelBits = 5,
  kChannels = 3,
};

static const uint8 kRowsOfItems[kItemRows] = {1, 2, 4};

typedef struct {
  uint8 row;
  uint8 index[kSwordRowColours];
} SwordRowFit;

static int ColourGap(uint16 a, uint16 b) {
  int total = 0;
  for (int i = 0; i < kChannels; i++) {
    int shift = i * kChannelBits;
    int gap = (a >> shift & 31) - (b >> shift & 31);
    total += gap * gap;
  }
  return total;
}

static int NearestInRow(const uint16 *row, uint16 colour, uint8 *index) {
  int best = ColourGap(row[1], colour);
  *index = 1;
  for (int i = 2; i < kSwordRowColours; i++) {
    int gap = ColourGap(row[i], colour);
    if (gap >= best)
      continue;
    best = gap;
    *index = (uint8)i;
  }
  return best;
}

static int FitRow(int part, uint8 row, SwordRowFit *fit) {
  const uint8 *own = GbaAltarSword_Colours(part);
  const uint16 *colours = aux_palette_buffer + kSpriteColours + row * kSwordRowColours;
  int total = 0;
  fit->row = row;
  fit->index[0] = 0;
  for (int i = 1; i < kSwordRowColours; i++) {
    int gap = NearestInRow(colours, WORD(own[i * sizeof(uint16)]), &fit->index[i]);
    if (i >= kSwordOwnFirst)
      total += gap;
  }
  return total;
}

static SwordRowFit BestFit(int part) {
  SwordRowFit best, next;
  int best_gap = FitRow(part, kRowsOfItems[0], &best);
  for (int i = 1; i < kItemRows; i++) {
    int gap = FitRow(part, kRowsOfItems[i], &next);
    if (gap >= best_gap)
      continue;
    best_gap = gap;
    best = next;
  }
  return best;
}

uint8 GbaAlttp_SwordArtPaletteFor(uint8 grant_id, uint8 native) {
  return GbaAlttp_IsSwordPartGrantId(grant_id) ? BestFit(grant_id - kSwordPartFirstId).row : native;
}

uint8 GbaAlttp_SwordArtShapeFor(uint8 grant_id, uint8 native) {
  return GbaAlttp_IsSwordPartGrantId(grant_id) ? kWideShape : native;
}

void GbaAlttp_WriteSwordArtFor(uint8 grant_id) {
  if (!GbaAlttp_IsSwordPartGrantId(grant_id))
    return;
  SwordRowFit fit = BestFit(grant_id - kSwordPartFirstId);
  GameHook_DecodeReceiptTiles(kSwordArt);
  for (int y = 0; y < DECODE_SLOT_SIDE; y++) {
    uint8 line[DECODE_SLOT_SIDE] = {0};
    for (int x = 0; x < kNarrowWidth; x++)
      line[kMargin + x] = fit.index[DecodeSlotGet(x, y)];
    for (int x = 0; x < DECODE_SLOT_SIDE; x++)
      DecodeSlotPut(x, y, line[x]);
  }
}
