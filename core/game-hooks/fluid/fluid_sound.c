/* @layer core-game-hooks @kind native */
// The sound orders of the hidden frames. The sound queue takes one state for each picture, so dozens at once
// would push it a quarter of a second behind. The hidden states are kept back, and what they ordered is given with
// the next shown one. A song that faded out in the original's slide fades here too: the fade first, the new song
// when it is over.
#include "../game_hooks_internal.h"
#include "fluid_state.h"

enum { kPorts = 4, kFadeOut = 0xf1, kFadeFrames = 40 };

static uint8 s_kept[kPorts];
static uint8 s_later_song;
static int s_fade_left;
static bool s_faded, s_give;

bool GameHook_FluidKeepsSound(uint8 *ports) {
  if (Fluid_IsHidden()) {
    s_faded |= ports[0] == kFadeOut;
    for (int i = 0; i < kPorts; i++)
      if (ports[i]) s_kept[i] = ports[i];
    return true;
  }
  if (s_give) {
    for (int i = 1; i < kPorts; i++)
      if (!ports[i]) ports[i] = s_kept[i];
    if (s_faded && s_kept[0] != kFadeOut) s_later_song = s_kept[0], s_fade_left = kFadeFrames;
    if (s_faded) ports[0] = kFadeOut;
    else if (s_kept[0]) ports[0] = s_kept[0];
    memset(s_kept, 0, sizeof(s_kept));
    s_give = s_faded = false;
  } else if (s_fade_left && --s_fade_left == 0) {
    ports[0] = s_later_song;
  } else if (s_fade_left) {
    ports[0] = kFadeOut;
  }
  return false;
}

void Fluid_SoundAfterChange(void) { s_give = true; }

void Fluid_SoundForget(void) {
  memset(s_kept, 0, sizeof(s_kept));
  s_later_song = 0, s_fade_left = 0;
  s_faded = s_give = false;
}
