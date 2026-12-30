/* @layer core-game-hooks @kind native */
// Turns a fade to white into a fade to grey (dim_flashes_veil.h).
#include "game_hooks_internal.h"
#include "dim_flashes_veil.h"

enum {
  kChannelMask = 31,
  kVeilGrey = 13,         // out of 31
  kWholePicture = 24,     // so many colours at once are the whole picture
  kFew = 8,
  kRestFrames = 8,        // colours that stand still for so long are the scene at rest
  kStayFrames = 60,       // a bright picture that stays this long is the scene itself, not a fade
  kWhite = 0x7fff,
  kWhiteColors = 48,
};

typedef struct VeilState {
  uint16 rest[kDimColors], last[kDimColors];
  int still;
  bool has_rest, rests_on_aim, is_veiled;
} VeilState;

static VeilState s_veil;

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

static int CountOther(const uint16 *a, const uint16 *b) {
  int count = 0;
  for (int i = 0; i < kDimColors; i++) count += a[i] != b[i];
  return count;
}

// The colours a fade leaves, or none when this is no fade to white. A warp aims for white, so its scene is
// the last picture at rest. Otherwise the game's aim is the scene, and only going past it is a fade: a
// picture that comes back from the dark stays below it.
static const uint16 *RestingColors(void) {
  int white = 0;
  for (int i = 0; i < kDimColors; i++) white += (aux_palette_buffer[i] & kWhite) == kWhite;
  if (white >= kWhiteColors) return s_veil.has_rest ? s_veil.rest : NULL;
  return s_veil.rests_on_aim ? aux_palette_buffer : NULL;
}

static bool IsFadeToWhite(const uint16 *rest, const uint16 *wanted) {
  int brighter = 0, darker = 0;
  for (int i = 0; i < kDimColors; i++) {
    const int way = WayToWhite(rest[i], wanted[i]);
    brighter += way > 0;
    darker += way < 0;
  }
  return brighter >= kWholePicture && darker < kFew;
}

static void FindRest(const uint16 *wanted) {
  s_veil.still = CountOther(s_veil.last, wanted) < kFew ? s_veil.still + 1 : 0;
  memcpy(s_veil.last, wanted, sizeof(s_veil.last));
  if (s_veil.still < (s_veil.is_veiled ? kStayFrames : kRestFrames)) return;
  memcpy(s_veil.rest, wanted, sizeof(s_veil.rest));
  s_veil.has_rest = true;
  s_veil.rests_on_aim = CountOther(aux_palette_buffer, wanted) < kWholePicture;
}

void DimVeil_Reset(void) { memset(&s_veil, 0, sizeof(s_veil)); }

bool DimVeil_Of(const uint16 *wanted, uint16 *out) {
  FindRest(wanted);
  memcpy(out, wanted, kDimColors * sizeof(uint16));
  const uint16 *rest = RestingColors();
  s_veil.is_veiled = rest != NULL && IsFadeToWhite(rest, wanted);
  if (!s_veil.is_veiled) return false;
  for (int i = 0; i < kDimColors; i++) {
    const int way = WayToWhite(rest[i], wanted[i]);
    if (way > 0) out[i] = TowardGrey(rest[i], way);
  }
  return true;
}
