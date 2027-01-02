/* @layer core-game-hooks @kind native */
// The save menu opens with a sound of its own (the cartridge's 0x75, played at 0x0806CF32). The sound of the
// choice that closes it takes the place of the original's in sounds.c.
#include "calculation.h"
#include "handheld.h"
#include "sounds.h"
#include "tone_mix.h"

enum { kCartridge_MenuOpens = 0x75 };

void SoundMenu_Opens(void) {
  if (Handheld(kHandheld_SaveMenuSound) && !Calculation_IsRunning())
    SoundTones_Play(kCartridge_MenuOpens, kTonePan_Centre);
}
