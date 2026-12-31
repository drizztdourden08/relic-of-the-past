/* @layer core-game-hooks @kind native */
// The Mimic Cave holds Eyegores.
//
// Four rooms turn the Eyegores of their list into mimics. The original compares the low byte of the
// room number, and the cave (0x10c) shares it with one of them (0x0c). The handheld compares the whole
// number (0x080ee074).
#include "handheld.h"
#include "world.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"

bool GameHook_EyegoreIsReal(void) {
  return Handheld(kHandheld_MimicCaveEyegores) != 0 && dungeon_room_index2 > 0xff;
}
