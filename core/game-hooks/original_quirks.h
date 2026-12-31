/* @layer core-game-hooks @kind native */
// The behaviour of the first Japanese cartridge (version 1.0), one switch per difference
// (original_quirks.c). The vendored code follows the US cartridge. Each switch is one bit of the WRAM
// byte kRam_OriginalQuirks (features.h), so a save state carries what a frame ran under and a replay
// repeats it. A clear byte is the vendored game, and Vanilla Safe keeps it clear.
#ifndef ORIGINAL_QUIRKS_H
#define ORIGINAL_QUIRKS_H

#include "src/types.h"

enum {
  // A dash that starts does not stop the item button or the sword of the same frame: the item dash and
  // the stored speed of the charged spin.
  kOriginalQuirk_DashItems = 1,
  // Deep water asks for the Flippers only when the splash ends, not on every frame spent swimming.
  kOriginalQuirk_SwimAnyone = 2,
  // The mirror takes the slots of the sliding blocks away also when it only beeps.
  kOriginalQuirk_MirrorBlocks = 4,
  // Coming through an entrance in recoil, the bunny test reads the camera instead of the bunny.
  kOriginalQuirk_SuperBunny = 8,
  // A change of overworld screen counts the submodule up, it does not set it to 1: the mirror and the
  // potions of the same frame then run on in the wrong mode.
  kOriginalQuirk_ScreenEdges = 16,
  // Enemies can touch the player while he falls into a pit.
  kOriginalQuirk_FallTouch = 32,
  // A blast throws the player by the height of the enemy in the first slot.
  kOriginalQuirk_BombRecoil = 64,
  // Not Japanese, a quirk of every version: the game gets left and right, or up and down, together. The
  // cross of an original pad cannot press both.
  kOriginalQuirk_OppositeDirections = 128,
  kOriginalQuirk_All = 255,
};

// Whether |quirk| is on in the frame that runs. Call sites: player.c, dungeon.c, overworld.c, ancilla.c.
bool GameHook_OriginalQuirk(uint8 quirk);

// The pad of the next frame, without the opposite directions unless their switch is on. It asks for the
// wanted byte, since the pad is read before the frame takes its switches over. A replay holds the pad as
// it left here. The rules of the mods see the buttons first (mods/mod_hooks.h). Call site: ZeldaRunFrame (zelda_rtl.c).
int GameHook_PadDirections(int inputs);

// The byte this frame should hold: what the host asked for, or 0 under Vanilla Safe. Read by the
// vendored table kCheatWramSlots (zelda_rtl.c), which writes it into WRAM and into the replay log.
uint8 OriginalQuirks_WantedByte(void);

#endif  // ORIGINAL_QUIRKS_H
