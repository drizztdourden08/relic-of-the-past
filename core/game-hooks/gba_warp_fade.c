/* @layer core-game-hooks @kind native */
/**
 * A warp pad's fade and this dungeon's palettes.
 *
 * A warp pad fades the picture to black, loads the next room, then fades in by adding one step
 * of each target colour to what is on screen (ApplyPaletteFilter_bounce). The base game loads
 * the new room's colours as the target only. This dungeon's palette load also puts them on
 * screen, which a door needs because its rooms differ in palette. After a warp the fade then
 * added the target to colours that were already there: every colour of the room came out
 * doubled and stayed so.
 *
 * The palette load asks here whether the picture is black before it writes, and hands the
 * answer back afterwards so the black picture is kept for the fade.
 */
#include "gba_alttp_internal.h"

#include <string.h>

#include "src/variables.h"

enum {
  kFirstFadedColour = 0x20,
  kBackgroundEnd = 0x80,
  kFadeGapStart = 0xd8,
  kFadeGapEnd = 0xe0,
  kFadedEnd = 0xf0,
};

bool GbaAlttp_PictureIsFadedOut(void) {
  for (int at = kFirstFadedColour; at < kBackgroundEnd; at++) {
    if (main_palette_buffer[at])
      return false;
  }
  return true;
}

void GbaAlttp_KeepPictureFadedOut(bool faded_out) {
  if (!faded_out)
    return;
  memset(main_palette_buffer + kFirstFadedColour, 0,
         (kFadeGapStart - kFirstFadedColour) * sizeof(uint16));
  memset(main_palette_buffer + kFadeGapEnd, 0, (kFadedEnd - kFadeGapEnd) * sizeof(uint16));
}
