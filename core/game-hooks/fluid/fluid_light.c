/* @layer core-game-hooks @kind native */
// What the light, the water and the ground read beside the picture (light_scene.h), for the sleeping places
// under it. Each sleeping copy records the same for its own part of the frame. The host hands these records over,
// and where the true picture has no ground they take the place of its own.
#include "../game_hooks_internal.h"
#include "../light_scene.h"
#include "../light_scene_mask.h"
#include <stdlib.h>
#include "fluid_state.h"

enum { kPlane_Mask,
       kPlane_Entries,
       kPlane_Casts,
       kPixelBytes = 2 };

static uint8 *s_mask, *s_entries;
static int s_width, s_height, s_cast_count;
static LightCast s_casts[kLightCast_Max];

static bool Fit(int width, int height) {
  if (s_mask != NULL && s_entries != NULL && width == s_width && height == s_height) return true;
  free(s_mask), free(s_entries);
  s_mask = calloc((size_t)width * height, kPixelBytes);
  s_entries = calloc((size_t)width * height, kPixelBytes);
  s_width = width, s_height = height;
  return s_mask != NULL && s_entries != NULL;
}

// Empties the records for a picture of this size. 0 while nobody records, then nothing has to be handed over.
EMSCRIPTEN_KEEPALIVE
int WasmFluidLightBegin(int width, int height) {
  s_cast_count = 0;
  if (!(g_light_scene_flags & kLightScene_Record) || !Fit(width, height)) return 0;
  memset(s_mask, 0, (size_t)width * height * kPixelBytes);
  memset(s_entries, 0, (size_t)width * height * kPixelBytes);
  return 1;
}

// Where a plane begins: the mask, the colour entries, or the next free place of the list of figures.
EMSCRIPTEN_KEEPALIVE
int WasmFluidLightPlane(int plane) {
  if (plane == kPlane_Casts) return (int)(uintptr_t)&s_casts[s_cast_count];
  return (int)(uintptr_t)(plane == kPlane_Mask ? s_mask : s_entries);
}

// How many figures still fit behind the ones handed over.
EMSCRIPTEN_KEEPALIVE
int WasmFluidLightRoom(void) { return kLightCast_Max - s_cast_count; }

// One sleeping place has been written into the planes: the rectangle of the picture it fills, and its |count|
// figures at the end of the list. Its pixels then name them by their place in the common list.
EMSCRIPTEN_KEEPALIVE
void WasmFluidLightPlace(int x, int y, int width, int height, int count) {
  for (int row = y; row < y + height; row++) {
    uint8 *p = s_mask + ((size_t)row * s_width + x) * kPixelBytes;
    for (int i = 0; i < width; i++, p += kPixelBytes)
      if (p[1] != kLightCast_None && p[1] != kLightCast_Air) p[1] = p[1] <= count ? (uint8)(p[1] + s_cast_count) : kLightCast_None;
  }
  s_cast_count += count;
}

// The figures of the true picture stand first in the list of the last frame, this many.
EMSCRIPTEN_KEEPALIVE
int WasmFluidOwnFigures(void) { return LightCast_Own(); }

void Fluid_MergeLight(uint8 *mask, uint8 *entries, int width, int height) {
  bool used = g_zenv.ppu->underPixels != NULL && s_mask != NULL && width == s_width && height == s_height;
  int first;
  LightCast_All(&first);
  // A sleeping camera can contain actors outside the strip taken from its picture.
  // Give an actor a shadow only when one of its pixels survives compositing.
  LightCast visible[kLightCast_Max];
  uint8 numbers[kLightCast_Max + 1] = {0};
  int count = 0;
  if (!used) {
    LightCast_Append(NULL, 0);
    return;
  }
  for (int i = 0, n = width * height * kPixelBytes; i < n; i += kPixelBytes) {
    if (mask[i] != kLightLayer_Gap) continue;
    mask[i] = s_mask[i];
    uint8 source = s_mask[i + 1];
    if (source == kLightCast_Air) mask[i + 1] = kLightCast_Air;
    else if (mask[i + 1] == kLightCast_None && source != kLightCast_None && source <= s_cast_count) {
      if (numbers[source] == 0 && first + count < kLightCast_Max) {
        visible[count++] = s_casts[source - 1];
        numbers[source] = (uint8)(first + count);
      }
      mask[i + 1] = numbers[source];
    }
    if (entries != NULL) entries[i] = s_entries[i], entries[i + 1] = s_entries[i + 1];
  }
  LightCast_Append(visible, count);
}
