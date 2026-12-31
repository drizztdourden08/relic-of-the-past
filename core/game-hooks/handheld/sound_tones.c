/* @layer core-game-hooks @kind native */
// The sounds the options take from the player's cartridge, played on top of the engine's block.
#include "gba_alttp_internal.h"
#include "sounds.h"
#include "tone_mix.h"

enum { kMaxTones = 16,
       kVoices = 4 };

typedef struct Voice {
  Tone tone;
  uint8 entry;
} Voice;

static Voice g_voices[kVoices];

static MemBlk Tones(void) {
  return GbaAlttpAsset(kGbaAssetOptionTones);
}

bool SoundTones_Has(uint8 cartridge_id) {
  return ToneMix_Find(Tones(), cartridge_id) >= 0;
}

// The voice that already plays this sound starts it again. Else a free one takes it, or the last.
static Voice *VoiceFor(int entry) {
  Voice *free_voice = &g_voices[kVoices - 1];
  for (int i = kVoices - 1; i >= 0; i--) {
    if (g_voices[i].tone.playing && g_voices[i].entry == entry)
      return &g_voices[i];
    if (!g_voices[i].tone.playing)
      free_voice = &g_voices[i];
  }
  return free_voice;
}

void SoundTones_Play(uint8 cartridge_id, uint8 pan) {
  int entry = ToneMix_Find(Tones(), cartridge_id);
  if (entry < 0 || entry >= kMaxTones)
    return;
  *VoiceFor(entry) = (Voice){.tone = {.playing = true, .pan = pan}, .entry = (uint8)entry};
}

void SoundTones_Mix(int16 *out, int frames, int channels) {
  for (int i = 0; i < kVoices; i++) {
    if (!g_voices[i].tone.playing)
      continue;
    MemBlk record = FindIndexInMemblk(Tones(), g_voices[i].entry);
    if (ToneMix_HasSamples(record))
      ToneMix_Add(&g_voices[i].tone, record, out, frames, channels);
    else
      g_voices[i].tone.playing = false;
  }
}
