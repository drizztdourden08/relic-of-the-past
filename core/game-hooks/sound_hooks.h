/* @layer core-game-hooks @kind native */
// Sound effects handed to the host (sound_hooks.c). Included from game_hooks.h, so the vendored
// call sites see it through the one hook header.
#ifndef GAME_HOOKS_SOUND_HOOKS_H
#define GAME_HOOKS_SOUND_HOOKS_H

#include "src/types.h"

// The three sound-effect ports the audio NMI writes, in the order it writes them. Ambient (APUI01)
// carries the looping environment sound; the two sfx channels (APUI02/APUI03) carry one-shots and the
// game picks whichever is free. An id means a different sound per channel, so a claim is per channel.
enum {
  kSoundChannel_Ambient = 0,
  kSoundChannel_Sfx1 = 1,
  kSoundChannel_Sfx2 = 2,
  kSoundChannel_Count = 3,
};

// Record which of the 64 sound ids the host can play on |channel|, as a bitmask pair (ids 0-31 in
// |low|, 32-63 in |high|). Out-of-range channels are ignored.
void GameHook_SetSoundClaim(int channel, uint32 low, uint32 high);

// Report one sound the game wants played, and answer whether the host took it. True means the host
// has claimed this id, and that is also the signal NOT to write the port, so the chip stays silent for
// it. Gated on kHostGate_ExternalAmbient / kHostGate_ExternalSfx: zero host-calls when off.
bool GameHook_Sound(int channel, uint8 raw);

// Whether the host claims |id| on |channel|. The predicate alone, with no report and no gate check.
bool GameHook_SoundClaimed(int channel, uint8 id);

// Diagnostics only: report one raise to the host's sound trace, gated on kHostGate_SoundTrace.
// Never changes what plays. GameHook_Sound calls it for every raise it sees; the after-load bed
// report calls it itself because it never goes through GameHook_Sound.
void GameHook_TraceSound(int channel, uint8 id, uint8 pan, bool claimed);

#endif  // GAME_HOOKS_SOUND_HOOKS_H
