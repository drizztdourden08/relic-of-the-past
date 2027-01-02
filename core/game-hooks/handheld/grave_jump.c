/* @layer core-game-hooks @kind native */
// A ledge on both sides of the grave that hides the cape: the player can hop down over the stones.
//
// In the handheld's map of the graveyard (area 0x14) four tiles of grass are the lip of a ledge.
#include "handheld.h"
#include "world.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"

enum {
  kGraveyard = 0x14,
  kLedgeDown = 0x29,
  kRow = 128 + 27,  // in 8 px tiles from the corner of the world
  kLeft = 256 + 48,
  kRight = 256 + 54,
  kWide = 2,
};

uint8 GameHook_GraveLedge(uint16 x, uint16 y, uint8 tile) {
  if (!Handheld(kHandheld_GraveJump) || overworld_screen_index != kGraveyard || y >> 3 != kRow)
    return tile;
  bool lip = (x >= kLeft && x < kLeft + kWide) || (x >= kRight && x < kRight + kWide);
  return lip ? kLedgeDown : tile;
}
