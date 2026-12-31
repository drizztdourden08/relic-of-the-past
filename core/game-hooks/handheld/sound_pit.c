/* @layer core-game-hooks @kind native */
// A bomb or a cane block that falls into a pit is heard. In the original it only disappears.
//
// The cartridge plays its sound 0x6c there (0x0811AFCA, 0x0811E3BC), which is the original's sound of
// something that falls or hops. A bomb that already bursts stays silent in both.
#include "calculation.h"
#include "game_hooks_internal.h"
#include "handheld.h"
#include "session_marks.h"
#include "sounds.h"
#include "src/ancilla.h"

enum { kFalls = 0x20 };

static SESSION_MARK uint8 s_falling;

void SoundPit_Falls(int k) {
  if (Handheld(kHandheld_PitSound) && !Calculation_IsRunning() && ancilla_item_to_link[k] == 0)
    s_falling = kFalls | Ancilla_CalculateSfxPan(k);
}

uint8 SoundPit_Take(void) {
  uint8 raw = s_falling;
  s_falling = 0;
  return raw;
}
