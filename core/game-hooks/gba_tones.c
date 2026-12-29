/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"

#include "snes/dsp.h"
#include "src/spc_player.h"
#include "src/sprite.h"
#include "src/variables.h"

/**
 * The two sounds of the dungeon that no base game sound matches: 0x4e and 0x4f of the last
 * fight's sword scene.
 *
 * The extraction reads their notes, instruments and samples from the player's own cartridge
 * and stores each sound as one run of samples at the cartridge's mixing rate, before panning.
 * Here a started sound is added on top of the engine's finished audio block, at the effect
 * volume the player chose. The engine's own sound chip is never written.
 *
 * A record is the cartridge's sound number, one byte that is not zero when the sound follows
 * the sprite's place on the screen, the sample rate, then signed 16-bit samples.
 */
enum {
  kMaxTones = 4,
  kRecordHeader = 4,
  kPanCentre = 0x40,
  kPanRight = 0x7f,
  kScreenWidth = 240,
  kFullVolume = 128,
  // The engine renders 534 samples of its 32000 Hz chip per block, resampled to the output.
  kChipRate = 32000,
  kChipBlock = 534,
};

// Not part of the game's memory: a sound that is playing is not in a saved state.
typedef struct Tone {
  bool playing;
  uint8 pan;
  uint64 at;  // sample position, 16 fraction bits
} Tone;

static Tone g_tones[kMaxTones];

// The cartridge's pan (0x0812A258): 0 at the left edge or past it, 0x7f past the right edge.
static uint8 PanOf(int k, bool follows_sprite) {
  if (!follows_sprite)
    return kPanCentre;
  int x = (int16)(Sprite_GetX(k) - BG2HOFS_copy2);
  return x < 0 ? 0 : x > kScreenWidth ? kPanRight
                                      : x * kPanRight / kScreenWidth;
}

bool GbaAlttp_PlayTone(int k, uint8 cartridge_id) {
  if (!GbaAlttp_IsPalaceActive())
    return false;
  for (int i = 0; i < kMaxTones; i++) {
    MemBlk record = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetTones), i);
    if (record.size > kRecordHeader && record.ptr[0] == cartridge_id) {
      g_tones[i] = (Tone){.playing = true, .pan = PanOf(k, record.ptr[1] != 0)};
      return true;
    }
  }
  return false;
}

static int16 AddClipped(int16 sample, int added) {
  int sum = sample + added;
  return sum < -32768 ? -32768 : sum > 32767 ? 32767
                                             : sum;
}

static void MixOne(Tone *tone, MemBlk record, int volume, int16 *out, int frames, int channels) {
  const int16 *samples = (const int16 *)(record.ptr + kRecordHeader);
  size_t count = (record.size - kRecordHeader) / sizeof(int16);
  uint64 rate = WORD(record.ptr[2]);
  uint64 step = (rate << 16) * kChipBlock / ((uint64)kChipRate * frames);
  for (int i = 0; i < frames; i++, out += channels) {
    size_t at = (size_t)(tone->at >> 16);
    if (at >= count) {
      tone->playing = false;
      return;
    }
    int sample = samples[at] * volume / kFullVolume;
    int left = sample * (kPanRight - tone->pan) / 64, right = sample * tone->pan / 64;
    if (channels == 1) {
      out[0] = AddClipped(out[0], (left + right) / 2);
    } else {
      out[0] = AddClipped(out[0], left);
      out[1] = AddClipped(out[1], right);
    }
    tone->at += step;
  }
}

void GbaAlttp_MixTones(int16 *out, int frames, int channels) {
  for (int i = 0; i < kMaxTones; i++) {
    if (!g_tones[i].playing)
      continue;
    MemBlk record = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetTones), i);
    if (!GbaAlttp_IsPalaceActive() || record.size <= kRecordHeader)
      g_tones[i].playing = false;
    else
      MixOne(&g_tones[i], record, g_zenv.player->dsp->sfxVolume, out, frames, channels);
  }
}
