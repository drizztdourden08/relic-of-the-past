/* @layer core-game-hooks @kind native */
// One sound of the second cartridge, added on top of the engine's finished audio block.
//
// A record is the cartridge's sound number, one byte that is not zero when the sound follows a
// place on the screen, the sample rate, then signed 16-bit samples.
#ifndef TONE_MIX_H
#define TONE_MIX_H

#include "src/types.h"
#include "src/util.h"

enum { kTonePan_Centre = 0x40,
       kTonePan_Right = 0x7f };

// Not part of the game's memory: a sound that is playing is not in a saved state.
typedef struct Tone {
  bool playing;
  uint8 pan;
  uint64 at;  // sample position, 16 fraction bits
} Tone;

/** The entry of |tones| that holds the sound |cartridge_id|, or -1. */
int ToneMix_Find(MemBlk tones, uint8 cartridge_id);

/** The pan of a sound at |x| of a screen |width| wide: 0 at the left edge or past it, 0x7f past the right. */
uint8 ToneMix_PanAt(int x, int width);

/** Whether |record| holds any samples. */
bool ToneMix_HasSamples(MemBlk record);

/** Adds the next |frames| of the sound at the effect volume the player chose, and stops it at its end. */
void ToneMix_Add(Tone *tone, MemBlk record, int16 *out, int frames, int channels);

#endif  // TONE_MIX_H
