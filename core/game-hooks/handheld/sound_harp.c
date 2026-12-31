/* @layer core-game-hooks @kind native */
// The harp of the Great Fairy plays the first time she appears on a file.
//
// At her pond the original asks for its track 27 and forgets the last track in the same step, so the harp
// starts again at every visit. A fountain she lives in asks for the same track on the way in, without
// forgetting, and is left alone. Once the harp was heard, the music that plays goes on.
#include "game_hooks_internal.h"
#include "handheld.h"
#include "save_bytes.h"
#include "sounds.h"

enum { kHarp = 27 };

bool SoundHarp_IsHeard(uint8 track) {
  if (track != kHarp || last_music_control != 0 || !Handheld(kHandheld_HarpOnce))
    return false;
  if (g_ram[SRM_HARP_HEARD] != 0)
    return true;
  g_ram[SRM_HARP_HEARD] = 1;
  return false;
}
