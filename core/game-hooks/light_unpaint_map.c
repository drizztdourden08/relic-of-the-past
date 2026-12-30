/* @layer core-game-hooks @kind native */
// Shade that is a tile of its own: the way through the open castle gate is laid with black squares and dark edge
// stones. While the light casts its own shadows (light_unpaint.h) the map shows the plain path there, for the draw
// of one frame.
#include "game_hooks_internal.h"
#include "light_unpaint_map.h"

typedef struct MapSwap {
  uint8 area;
  uint16 from, to;
} MapSwap;

typedef struct MapUndo {
  uint16 address, word;
} MapUndo;

enum {
  kMapWords = 32 * 32,
  kVramMask = 0x7fff,
  kUndo_Max = 128,
};

static const MapSwap kSwaps[] = {
  {0x1b, 0x090c, 0x0d0f},
  {0x1b, 0x0d1e, 0x0d1f},
  {0x1b, 0x4d1e, 0x4d1f},
};

static MapUndo s_undo[kUndo_Max];
static int s_undo_count;

static void Swap(uint16 *vram, uint16 address, const MapSwap *swap) {
  if (vram[address] != swap->from || s_undo_count == kUndo_Max) return;
  s_undo[s_undo_count++] = (MapUndo){address, swap->from};
  vram[address] = swap->to;
}

void LightUnpaintMap_Begin(Ppu *ppu, uint8 area) {
  s_undo_count = 0;
  const BgLayer *layer = &ppu->bgLayer[1];
  const int words = kMapWords << (layer->tilemapWider + layer->tilemapHigher);
  for (int i = 0; i < (int)countof(kSwaps); i++) {
    if (kSwaps[i].area != area) continue;
    for (int word = 0; word < words; word++) Swap(ppu->vram, (uint16)((layer->tilemapAdr + word) & kVramMask), &kSwaps[i]);
  }
}

void LightUnpaintMap_End(Ppu *ppu) {
  while (s_undo_count > 0) {
    const MapUndo *undo = &s_undo[--s_undo_count];
    ppu->vram[undo->address] = undo->word;
  }
}
