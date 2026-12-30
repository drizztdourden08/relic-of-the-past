/* @layer core-game-hooks @kind native */
// Turns a fade to white into a fade to grey (dim_flashes_veil.h).
#include "game_hooks_internal.h"
#include "dim_flashes_veil.h"

enum {
  kChannelMask = 31,
  kVeilGrey = 13,         // out of 31
  kWholePicture = 24,     // so many colours at once are the whole picture
  kFew = 8,
};

static bool s_has_rested;

static int Channel(uint16 color, int shift) { return (color >> shift) & kChannelMask; }

// How far |color| went from its resting value to white, in 31 parts; -1 when a channel got darker.
static int WayToWhite(uint16 rest, uint16 color) {
  int most = 0;
  for (int shift = 0; shift < 15; shift += 5) {
    const int from = Channel(rest, shift), to = Channel(color, shift);
    if (to < from) return -1;
    if (from < kChannelMask) {
      const int way = (to - from) * kChannelMask / (kChannelMask - from);
      if (way > most) most = way;
    }
  }
  return most;
}

static uint16 TowardGrey(uint16 rest, int way) {
  uint16 color = 0;
  for (int shift = 0; shift < 15; shift += 5) {
    const int from = Channel(rest, shift);
    color |= (from + (kVeilGrey - from) * way / kChannelMask) << shift;
  }
  return color;
}

void DimVeil_Reset(void) { s_has_rested = false; }

void DimVeil_Of(const uint16 *wanted, uint16 *out) {
  int brighter = 0, darker = 0;
  for (int i = 0; i < kDimColors; i++) {
    const int way = WayToWhite(aux_palette_buffer[i], wanted[i]);
    brighter += way > 0;
    darker += way < 0;
  }
  memcpy(out, wanted, kDimColors * sizeof(uint16));
  if (brighter + darker < kFew) s_has_rested = true;
  if (!s_has_rested || brighter < kWholePicture || darker >= kFew) return;
  for (int i = 0; i < kDimColors; i++) {
    const int way = WayToWhite(aux_palette_buffer[i], wanted[i]);
    if (way > 0) out[i] = TowardGrey(aux_palette_buffer[i], way);
  }
}
