/* @layer core-game-hooks @kind native */
// The countdown of the big bomb in the digits of the counters above. The handheld shows it in digits of its
// own; those are a picture of its cartridge, so the small ones of the original stand in.
#include "looks.h"
#include "handheld.h"

#include "src/variables.h"

enum { kUpper = 0xf2 / 2,
       kLower = 0x132 / 2,
       kDigit = 0x2490,
       kBlank = 0x7f,
       kGone = 0x80 };

void GameHook_BombCountdown(void) {
  uint8 left = super_bomb_indicator_unk2;
  if (!Handheld(kHandheld_BigBombPulses) || left >= kGone) return;
  hud_tile_indices_buffer[kUpper] = hud_tile_indices_buffer[kUpper + 1] = kBlank;
  hud_tile_indices_buffer[kLower] = left >= 10 ? kDigit + left / 10 : kBlank;
  hud_tile_indices_buffer[kLower + 1] = kDigit + left % 10;
}
