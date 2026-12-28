/* @layer core-game-hooks @kind native */
/**
 * The roller and the cannon balls of the water room lie under the water's surface.
 *
 * The cartridge gives them a depth behind the half-transparent surface, so the water colours
 * them where it covers them and leaves them alone over the walls. Here the surface is what
 * color math adds from the sub-screen, so color math is opened up to sprites for the picture,
 * and only to the slots that show these two fixtures: the player, his splash and the cannons
 * stay as they are.
 */
#include "gba_alttp_internal.h"

#include "snes/ppu.h"

enum {
  kSlots = 128,
  kSpriteMath = 0x10,
  kBallChar = 0x24,
  kBallRow = 4,
  kRollerCharFirst = 0x88,
  kRollerCharLast = 0x9e,
  kRollerRow = 6,
};

static bool LiesUnderWater(uint16 entry) {
  uint8 character = (uint8)entry;
  int row = entry >> 9 & 7;
  bool roller = character >= kRollerCharFirst && character <= kRollerCharLast;
  return (row == kBallRow && character == kBallChar) || (row == kRollerRow && roller);
}

void GbaAlttp_BlendSpritesUnderWater(struct Ppu *ppu) {
  GbaAlttpDrawLeftWater(ppu);
  if (!GbaAlttp_IsWaterRoom())
    return;
  for (int slot = 0; slot < kSlots; slot++)
    ppu->oamBlends[slot] = LiesUnderWater(ppu->oam[slot * 2 + 1]);
  ppu->blendSomeSprites = true;
  ppu->mathEnabled |= kSpriteMath;
}
