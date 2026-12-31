/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "dim_flashes.h"
#include "light_scene.h"
#include "light_scene_entries.h"
#include <stdlib.h>

enum {
  kEntries_Data,
  kEntries_Size,
  kEntries_Colors,
  kEntries_Brightness,
  kEntries_IsVeilHalf,
  kEntries_ShiftX,
  kEntries_ShiftY,
  kEntries_Words,
};

enum {
  kMathNever = 3,
  kScrollBits = 0x3ff,
  kScrollHalf = 0x200,
  kPrioLow = 8,
  kPrioHigh = 12,
};

static uint8 *s_entries;
static int s_size;
static int32 s_header[kEntries_Words];

void LightEntries_Free(void) {
  free(s_entries);
  s_entries = NULL;
  s_size = 0;
}

uint8 *LightEntries_Data(void) { return s_entries; }

static bool Fit(int size) {
  if (s_entries != NULL && s_size == size) return true;
  LightEntries_Free();
  s_entries = (uint8 *)calloc(size, 1);
  if (s_entries != NULL) s_size = size;
  return s_entries != NULL;
}

static bool HasVeil(const Ppu *ppu) {
  return ppu->preventMathMode != kMathNever && ppu->addSubscreen && !ppu->subtractColor && ppu->mathEnabled
      && (ppu->screenEnabled[1] & 1);
}

static uint8 VeilOf(PpuZbufType z) {
  const int prio = z >> 12;
  return prio == kPrioLow || prio == kPrioHigh ? (uint8)z : 0;
}

void LightEntries_Line(const Ppu *ppu, const LightMask *mask, int row) {
  if (!(g_light_scene_flags & kLightScene_Entries) || !Fit(mask->width * mask->height * 2)) return;
  const int first = kPpuExtraLeftRight - ppu->extraLeftRight;
  const PpuZbufType *shown = ppu->bgBuffers[0].data + first, *under = ppu->bgBuffers[1].data + first;
  const bool veiled = HasVeil(ppu);
  uint8 *out = s_entries + (size_t)row * mask->width * 2;
  for (int x = 0; x < mask->width; x++, out += 2) {
    out[0] = (uint8)shown[x];
    out[1] = veiled ? VeilOf(under[x]) : 0;
  }
}

static int32 Shift(int upper, int ground) {
  const int apart = (upper - ground) & kScrollBits;
  return apart >= kScrollHalf ? apart - kScrollBits - 1 : apart;
}

EMSCRIPTEN_KEEPALIVE
int WasmLightSceneEntries(void) {
  if (!(g_light_scene_flags & kLightScene_Entries) || s_entries == NULL) return 0;
  const Ppu *ppu = g_zenv.ppu;
  s_header[kEntries_Data] = (int32)(uintptr_t)s_entries;
  s_header[kEntries_Size] = s_size;
  s_header[kEntries_Colors] = (int32)(uintptr_t)DimFlashes_ShownColors(ppu);
  s_header[kEntries_Brightness] = ppu->forcedBlank ? 0 : ppu->brightness;
  s_header[kEntries_IsVeilHalf] = ppu->halfColor;
  s_header[kEntries_ShiftX] = Shift(ppu->bgLayer[0].hScroll, ppu->bgLayer[1].hScroll);
  s_header[kEntries_ShiftY] = Shift(ppu->bgLayer[0].vScroll, ppu->bgLayer[1].vScroll);
  return (int)(uintptr_t)s_header;
}
