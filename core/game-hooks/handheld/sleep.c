/* @layer core-game-hooks @kind native */
// L, R and Select together put the game to sleep, and the same three wake it.
//
// Asleep, no frame of the game runs, so its memory, its clock and its random numbers stand still. The
// picture is blanked at the picture unit, which the next frame of the game sets again. The state is a recorded
// byte behind the options: a recording holds only the buttons, and has to fall asleep at the same frame.
// Until the three are let go the game does not see them, or waking would open the save menu.
#include "pad.h"

#include "calculation.h"
#include "game_hooks_internal.h"
#include "handheld.h"
#include "snes/snes_regs.h"
#include "src/features.h"

enum { kRam_Sleep = kRam_HandheldEnd - 6 };
_Static_assert(kRam_Handheld + kHandheld_Count <= kRam_Sleep, "the options run into the byte of the sleep");

enum { kAsleep = 1,
       kChordHeld = 2,
       kChord = kPadIn_L | kPadIn_R | kPadIn_Select,
       kForcedBlank = 0x80 };

// The host covers its own layers and its own music. It hears of every change, also of one a loaded state makes.
static void TellHost(bool is_asleep) {
  static bool s_told_asleep;
  if (is_asleep == s_told_asleep || Calculation_IsRunning()) return;
  s_told_asleep = is_asleep;
  EM_ASM({
    if (typeof window !== 'undefined' && window.__onHandheldSleep) {
      window.__onHandheldSleep($0 !== 0);
    } }, is_asleep);
}

bool Sleep_IsAsleep(void) {
  return Handheld(kHandheld_SleepButtons) && (g_ram[kRam_Sleep] & kAsleep) != 0;
}

static uint8 NextState(uint8 state, uint16 held) {
  bool is_pressed = (held & kChord) == kChord && !(state & kChordHeld);
  if (is_pressed) return (state ^ kAsleep) | kChordHeld;
  return (held & kChord) != 0 ? state : state & ~kChordHeld;
}

bool HandheldPad_Sleeps(int *pad) {
  uint8 state = Handheld(kHandheld_SleepButtons) ? NextState(g_ram[kRam_Sleep], (uint16)*pad) : 0;
  if (state != g_ram[kRam_Sleep]) g_ram[kRam_Sleep] = state;
  TellHost((state & kAsleep) != 0);
  if (state & kChordHeld) *pad &= ~kChord;
  *pad = FewButtons_Pad((uint16)*pad);
  if (state & kAsleep) zelda_ppu_write(INIDISP, kForcedBlank);
  return (state & kAsleep) != 0;
}
