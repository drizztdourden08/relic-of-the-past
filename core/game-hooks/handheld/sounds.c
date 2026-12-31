/* @layer core-game-hooks @kind native */
#include "sounds.h"

#include "calculation.h"
#include "game_hooks_internal.h"
#include "handheld.h"
#include "pad.h"
#include "tone_mix.h"

enum {
  kSoundBits = 0x3f,
  kMudStep = 27,
  kWaterStep = 28,
  kChoiceMade = 43,
  kMireScreen = 0x70,
  kMenuModule = 14,
  kSaveMenu = 11,
  kCartridge_ChoiceMade = 0x76,
};

static bool IsMudStep(uint8 id) {
  return id == kMudStep && Handheld(kHandheld_MireWaterSteps) && !player_is_indoors && BYTE(overworld_screen_index) == kMireScreen;
}

static bool IsSaveMenuChoice(uint8 id) {
  return id == kChoiceMade && Handheld(kHandheld_SaveMenuSound) && main_module_index == kMenuModule && submodule_index == kSaveMenu && SoundTones_Has(kCartridge_ChoiceMade);
}

uint8 HandheldSounds_Replace(int channel, uint8 raw) {
  if (Calculation_IsRunning())
    return raw;
  uint8 id = raw & kSoundBits;
  if (id != 0)
    SoundVoice_Hear(channel, id);
  if (channel != kSoundChannel_Sfx1)
    return raw;
  if (raw == 0)
    return SoundPit_Take();
  if (IsMudStep(id))
    return (raw & ~kSoundBits) | kWaterStep;
  if (IsSaveMenuChoice(id)) {
    SoundTones_Play(kCartridge_ChoiceMade, kTonePan_Centre);
    return 0;
  }
  return raw;
}

void HandheldSounds_Mix(int16 *out, int frames, int channels) {
  if (Sleep_IsAsleep()) {
    memset(out, 0, sizeof(int16) * frames * channels);
    return;
  }
  SoundTones_Mix(out, frames, channels);
  SoundRough_Apply(out, frames, channels);
}
