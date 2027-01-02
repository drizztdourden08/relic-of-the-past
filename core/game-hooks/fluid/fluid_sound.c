/* @layer core-game-hooks @kind native */
// The sound orders of the hidden frames. The sound queue takes one state for each picture, so dozens at once
// would push it a quarter of a second behind. The hidden states are kept back, and what they ordered is given with
// the next shown one. The native music fades down and back up around a song change, while MSU mixes its tracks.
#include "../game_hooks_internal.h"
#include "fluid_state.h"
#include <stdlib.h>

enum { kPorts = 4,
       kHalfFade = 15,
       kFadeFrames = 2 * kHalfFade };

static uint8 s_kept[kPorts];
static uint8 s_later_song;
static int s_fade_left;
static bool s_give;
static uint8 s_music_gain = 128;

uint8 GameHook_FluidMusicGain(void) { return s_music_gain; }

bool GameHook_FluidKeepsSound(uint8 *ports) {
  if (Fluid_IsHidden()) {
    for (int i = 0; i < kPorts; i++)
      if (ports[i]) s_kept[i] = ports[i];
    return true;
  }
  if (s_give) {
    for (int i = 1; i < kPorts; i++)
      if (!ports[i]) ports[i] = s_kept[i];
    uint8 cue = s_kept[0] ? s_kept[0] : ports[0];
    if (cue && cue < 0xf0 && !GameHook_MusicExternal()) {
      s_later_song = cue;
      s_fade_left = kFadeFrames;
    } else if (cue) {
      ports[0] = cue;
      s_fade_left = 0;
    }
    memset(s_kept, 0, sizeof(s_kept));
    s_give = false;
  } else if (ports[0] && ports[0] != s_later_song) {
    s_fade_left = 0;
  }
  if (s_fade_left) {
    ports[0] = s_fade_left == kHalfFade ? s_later_song : 0;
    s_music_gain = 128 * abs(s_fade_left - kHalfFade) / kHalfFade;
    s_fade_left--;
  } else {
    s_music_gain = 128;
  }
  return false;
}

void Fluid_SoundAfterChange(void) { s_give = true; }

void Fluid_SoundForget(void) {
  memset(s_kept, 0, sizeof(s_kept));
  s_later_song = 0, s_fade_left = 0;
  s_give = false;
  s_music_gain = 128;
}
