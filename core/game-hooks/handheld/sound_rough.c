/* @layer core-game-hooks @kind native */
// The sound of the handheld: its program mixes at 10512 Hz (0x2910) and hands 8 bits to the speaker, with
// nothing between two samples. The finished block is held the same way: a sample stays until the next one of
// that rate, and only its high byte is kept. Music and effects alike.
#include "handheld.h"
#include "sounds.h"

enum { kMixRate = 0x2910,
       kChipRate = 32000,
       kChipBlock = 534,
       kSides = 2,
       kLowBits = 0xff };

static uint32 g_phase;
static int16 g_held[kSides];

void SoundRough_Apply(int16 *out, int frames, int channels) {
  if (!Handheld(kHandheld_PoorerSound) || channels > kSides)
    return;
  uint32 step = kMixRate * kChipBlock, whole = (uint32)(kChipRate * frames);
  for (int i = 0; i < frames; i++, out += channels) {
    g_phase += step;
    bool takes_new = g_phase >= whole;
    if (takes_new)
      g_phase %= whole;
    for (int side = 0; side < channels; side++) {
      if (takes_new)
        g_held[side] = (int16)(out[side] & ~kLowBits);
      out[side] = g_held[side];
    }
  }
}
