/* @layer core-game-hooks @kind native */
// Every color of the picture a step lighter, black and full light where they are.
//
// The cartridge keeps the original's palettes unchanged and sends them as they are, so there is no
// table of it to follow: the steps here are the app's own, 31 * (level / 31) ^ 0.8. They are lent to
// the picture unit for the time a frame is drawn and never reach the game's palettes in WRAM.
#include "lighter_colors.h"

#include <string.h>

#include "handheld.h"

enum { kLevels = 32,
       kLevelMask = 31,
       kGreenShift = 5,
       kBlueShift = 10 };

typedef struct Lent {
  uint16 real[sizeof(((Ppu *)0)->cgram) / sizeof(uint16)];
  uint16 shown[sizeof(((Ppu *)0)->cgram) / sizeof(uint16)];
  bool is_drawn;
} Lent;

static Lent s_lent;

static uint16 Lighter(uint16 color) {
  static const uint8 kSteps[kLevels] = {0, 2, 3, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 15, 16, 17,
                                        18, 19, 20, 21, 22, 23, 24, 24, 25, 26, 27, 28, 29, 29, 30, 31};
  return kSteps[color & kLevelMask] | kSteps[color >> kGreenShift & kLevelMask] << kGreenShift | kSteps[color >> kBlueShift & kLevelMask] << kBlueShift;
}

static void Lighten(const uint16 *from) {
  for (size_t i = 0; i < sizeof(s_lent.shown) / sizeof(uint16); i++) s_lent.shown[i] = Lighter(from[i]);
}

void LighterColors_Begin(Ppu *ppu) {
  s_lent.is_drawn = Handheld(kHandheld_LighterColors) != 0;
  if (!s_lent.is_drawn) return;
  memcpy(s_lent.real, ppu->cgram, sizeof(s_lent.real));
  Lighten(ppu->cgram);
  memcpy(ppu->cgram, s_lent.shown, sizeof(s_lent.shown));
}

void LighterColors_End(Ppu *ppu) {
  if (s_lent.is_drawn) memcpy(ppu->cgram, s_lent.real, sizeof(s_lent.real));
  s_lent.is_drawn = false;
}

uint16 LighterColors_Of(uint16 color) {
  return Handheld(kHandheld_LighterColors) ? Lighter(color) : color;
}

const uint16 *LighterColors_Shown(const uint16 *colors) {
  return Handheld(kHandheld_LighterColors) ? s_lent.shown : colors;
}
