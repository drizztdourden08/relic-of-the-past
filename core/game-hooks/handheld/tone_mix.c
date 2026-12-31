/* @layer core-game-hooks @kind native */
#include "tone_mix.h"

#include "snes/dsp.h"
#include "src/spc_player.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"

enum {
  kRecordHeader = 4,
  kFullVolume = 128,
  // The engine renders 534 samples of its 32000 Hz chip per block, resampled to the output.
  kChipRate = 32000,
  kChipBlock = 534,
};

int ToneMix_Find(MemBlk tones, uint8 cartridge_id) {
  for (int i = 0;; i++) {
    MemBlk record = FindIndexInMemblk(tones, i);
    if (record.size == 0)
      return -1;
    if (record.ptr[0] == cartridge_id)
      return i;
  }
}

// The cartridge's pan (0x0812A258).
uint8 ToneMix_PanAt(int x, int width) {
  return x < 0 ? 0 : x > width ? kTonePan_Right
                               : x * kTonePan_Right / width;
}

bool ToneMix_HasSamples(MemBlk record) {
  return record.size > kRecordHeader;
}

static int16 AddClipped(int16 sample, int added) {
  int sum = sample + added;
  return sum < -32768 ? -32768 : sum > 32767 ? 32767
                                             : sum;
}

void ToneMix_Add(Tone *tone, MemBlk record, int16 *out, int frames, int channels) {
  const int16 *samples = (const int16 *)(record.ptr + kRecordHeader);
  size_t count = (record.size - kRecordHeader) / sizeof(int16);
  uint64 rate = WORD(record.ptr[2]);
  uint64 step = (rate << 16) * kChipBlock / ((uint64)kChipRate * frames);
  int volume = g_zenv.player->dsp->sfxVolume;
  for (int i = 0; i < frames; i++, out += channels) {
    size_t at = (size_t)(tone->at >> 16);
    if (at >= count) {
      tone->playing = false;
      return;
    }
    int sample = samples[at] * volume / kFullVolume;
    int left = sample * (kTonePan_Right - tone->pan) / 64, right = sample * tone->pan / 64;
    if (channels == 1) {
      out[0] = AddClipped(out[0], (left + right) / 2);
    } else {
      out[0] = AddClipped(out[0], left);
      out[1] = AddClipped(out[1], right);
    }
    tone->at += step;
  }
}
