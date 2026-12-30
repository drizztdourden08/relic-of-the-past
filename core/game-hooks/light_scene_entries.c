/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "light_scene.h"
#include "light_scene_entries.h"
#include <stdlib.h>

enum {
  kEntries_Data,
  kEntries_Size,
  kEntries_Colors,
  kEntries_Brightness,
  kEntries_Words,
};

static uint8 *s_entries;
static int s_size;
static int32 s_header[kEntries_Words];

void LightEntries_Free(void) {
  free(s_entries);
  s_entries = NULL;
  s_size = 0;
}

static bool Fit(int size) {
  if (s_entries != NULL && s_size == size) return true;
  LightEntries_Free();
  s_entries = (uint8 *)calloc(size, 1);
  if (s_entries != NULL) s_size = size;
  return s_entries != NULL;
}

void LightEntries_Line(const LightMask *mask, const PpuZbufType *line, int row) {
  if (!(g_light_scene_flags & kLightScene_Entries) || !Fit(mask->width * mask->height)) return;
  uint8 *out = s_entries + (size_t)row * mask->width;
  for (int x = 0; x < mask->width; x++) out[x] = (uint8)line[x];
}

EMSCRIPTEN_KEEPALIVE
int WasmLightSceneEntries(void) {
  if (!(g_light_scene_flags & kLightScene_Entries) || s_entries == NULL) return 0;
  const Ppu *ppu = g_zenv.ppu;
  s_header[kEntries_Data] = (int32)(uintptr_t)s_entries;
  s_header[kEntries_Size] = s_size;
  s_header[kEntries_Colors] = (int32)(uintptr_t)ppu->cgram;
  s_header[kEntries_Brightness] = ppu->forcedBlank ? 0 : ppu->brightness;
  return (int)(uintptr_t)s_header;
}
