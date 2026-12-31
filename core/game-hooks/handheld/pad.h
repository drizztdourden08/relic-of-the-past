/* @layer core-game-hooks @kind native */
// What the handheld does with the pad before the game sees it (few_buttons.c, sleep.c).
#ifndef HANDHELD_PAD_H
#define HANDHELD_PAD_H

#include "src/types.h"

// The buttons as the host hands them over, the first one of the pad's shift register in bit 0.
enum {
  kPadIn_B = 1 << 0,
  kPadIn_Y = 1 << 1,
  kPadIn_Select = 1 << 2,
  kPadIn_A = 1 << 8,
  kPadIn_X = 1 << 9,
  kPadIn_L = 1 << 10,
  kPadIn_R = 1 << 11,
};

/**
 * Turns the held buttons in |pad| into the ones the game gets. True when this frame of the game does
 * not run, since it sleeps. Call site: ZeldaRunFrame (zelda_rtl.c).
 */
bool HandheldPad_Sleeps(int *pad);

/** The buttons the game gets under the layout of the handheld. */
uint16 FewButtons_Pad(uint16 held);

/** True while the game sleeps: its sound is silent then (sounds.c). */
bool Sleep_IsAsleep(void);

#endif  // HANDHELD_PAD_H
