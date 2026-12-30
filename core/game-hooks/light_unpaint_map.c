/* @layer core-game-hooks @kind native */
// Shade that is a tile of its own: the way through the open castle gate is laid with black squares and dark edge
// stones. While the light casts its own shadows (light_unpaint.h) the map shows the plain path there, for the draw
// of one frame. The wide view reads its ground from a map of the whole area (BgLayer.world), the plain view from the
// one in the video memory, so the squares are exchanged in the one that is drawn.
#include "game_hooks_internal.h"
#include "light_unpaint_map.h"

typedef struct MapSwap {
  uint8 area;
  uint16 from, to;
} MapSwap;

typedef struct MapUndo {
  uint16 *place;
  uint16 word;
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

static void Swap(uint16 *place, const MapSwap *swap) {
  if (*place != swap->from || s_undo_count == kUndo_Max) return;
  s_undo[s_undo_count++] = (MapUndo){place, swap->from};
  *place = swap->to;
}

static void SwapAll(Ppu *ppu, BgLayer *layer, const MapSwap *swap) {
  if (layer->useWorld && layer->world != NULL) {
    const int cells = (int)layer->worldW * layer->worldH;
    for (int cell = 0; cell < cells; cell++) Swap(&layer->world[cell], swap);
  }
  const int words = kMapWords << (layer->tilemapWider + layer->tilemapHigher);
  for (int word = 0; word < words; word++) Swap(&ppu->vram[(layer->tilemapAdr + word) & kVramMask], swap);
}

void LightUnpaintMap_Begin(Ppu *ppu, uint8 area) {
  s_undo_count = 0;
  for (int i = 0; i < (int)countof(kSwaps); i++)
    if (kSwaps[i].area == area) SwapAll(ppu, &ppu->bgLayer[1], &kSwaps[i]);
}

void LightUnpaintMap_End(Ppu *ppu) {
  (void)ppu;
  while (s_undo_count > 0) {
    const MapUndo *undo = &s_undo[--s_undo_count];
    *undo->place = undo->word;
  }
}
