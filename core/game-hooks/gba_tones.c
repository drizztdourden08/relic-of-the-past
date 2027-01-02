/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"
#include "handheld/sounds.h"
#include "handheld/tone_mix.h"

#include "src/sprite.h"
#include "src/variables.h"

/**
 * The two sounds of the dungeon that no base game sound matches: 0x4e and 0x4f of the last
 * fight's sword scene.
 *
 * The extraction reads their notes, instruments and samples from the player's own cartridge
 * and stores each sound as one run of samples at the cartridge's mixing rate, before panning.
 * Here a started sound is added on top of the engine's finished audio block. The engine's own
 * sound chip is never written.
 */
enum { kMaxTones = 4,
       kScreenWidth = 240 };

static Tone g_tones[kMaxTones];

static uint8 PanOf(int k, bool follows_sprite) {
  if (!follows_sprite)
    return kTonePan_Centre;
  return ToneMix_PanAt((int16)(Sprite_GetX(k) - BG2HOFS_copy2), kScreenWidth);
}

bool GbaAlttp_PlayTone(int k, uint8 cartridge_id) {
  if (!GbaAlttp_IsPalaceActive())
    return false;
  MemBlk tones = GbaAlttpAsset(kGbaAssetTones);
  int i = tones.size == 0 ? -1 : ToneMix_Find(tones, cartridge_id);
  if (i < 0 || i >= kMaxTones)
    return false;
  MemBlk record = FindIndexInMemblk(tones, i);
  g_tones[i] = (Tone){.playing = true, .pan = PanOf(k, record.ptr[1] != 0)};
  return true;
}

void GbaAlttp_MixTones(int16 *out, int frames, int channels) {
  for (int i = 0; i < kMaxTones; i++) {
    if (!g_tones[i].playing)
      continue;
    MemBlk record = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetTones), i);
    if (!GbaAlttp_IsPalaceActive() || !ToneMix_HasSamples(record))
      g_tones[i].playing = false;
    else
      ToneMix_Add(&g_tones[i], record, out, frames, channels);
  }
  HandheldSounds_Mix(out, frames, channels);
}
