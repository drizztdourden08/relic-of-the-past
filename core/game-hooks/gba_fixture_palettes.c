/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"

#include "src/variables.h"

/**
 * Whether this room spawns the fixtures whose palettes differ from the base game's.
 *
 * The adjustment belongs only to those rooms: applied everywhere it would recolour other
 * rooms' enemies, which share the same characters.
 */
bool GbaAlttp_RoomHasFixtures(void) {
  static uint16 cached_room = 0xffff;
  static bool cached_result;
  if (!GbaAlttp_IsPalaceActive())
    return false;
  if (dungeon_room_index != cached_room) {
    cached_room = dungeon_room_index;
    cached_result = false;
    const uint8 *src = GbaAlttp_GetRoomSprites(dungeon_room_index);
    if (src) {
      for (src++; *src != 0xff; src += 3) {
        uint8 type = src[2];
        if (type == 0x5d || type == 0x66 || type == 0x67) {
          cached_result = true;
          break;
        }
      }
    }
  }
  return cached_result;
}

/**
 * Palettes for the dungeon's fixtures.
 *
 * Their art is already in the room's own sheets and the engine names the right characters
 * for it; what the cartridge does differently is the palette each one draws with, read from
 * its live object attribute memory in the room itself. The cannons also rise to the top
 * object priority: on the cartridge they draw in front of the covering layer (objects win
 * priority ties there), and this engine's equivalent is the priority level that beats a
 * priority-promoted upper layer.
 */
enum {
  kOamPaletteMask = 0x0e,
  kOamPaletteShift = 1,
  kOamPriorityMask = 0x30,
  kOamPriorityShift = 4,
  kPriorityInFront = 3,  /* every fixture: measured at one depth on the cartridge, all in front */
  kCannonCharClosed = 0x2e,
  kCannonCharOpen = 0x0e,
  kBallChar = 0x24,
  kRollerCharFirst = 0x88,
  kRollerCharLast = 0x9e,
  kCannonPalette = 6,
  kBallPalette = 4,
  kRollerPalette = 6,
  kNoPalette = 0xff,
};

/**
 * Palette and depth for one fixture character.
 *
 * Depth needs translating, not copying: on the cartridge these objects sit in front of every
 * background but the topmost, while the level this engine gives them draws behind even plain
 * floor - which is why a roller could damage the player without ever appearing.
 */
static uint8 FixturePalette(uint8 charnum, uint8 *priority) {
  if (charnum == kCannonCharClosed || charnum == kCannonCharOpen) {
    *priority = kPriorityInFront;
    return kCannonPalette;
  }
  if (charnum == kBallChar) {
    *priority = kPriorityInFront;
    return kBallPalette;
  }
  if (charnum >= kRollerCharFirst && charnum <= kRollerCharLast) {
    *priority = kPriorityInFront;
    return kRollerPalette;
  }
  return kNoPalette;
}

uint8 GbaAlttp_AdjustSpriteOamFlags(uint8 charnum, uint8 flags) {
  if (!GbaAlttp_RoomHasFixtures())
    return flags;
  uint8 priority = 0;
  uint8 palette = FixturePalette(charnum, &priority);
  if (palette == kNoPalette)
    return flags;
  flags = (uint8)((flags & ~kOamPaletteMask) | (palette << kOamPaletteShift));
  return (uint8)((flags & ~kOamPriorityMask) | (priority << kOamPriorityShift));
}

/**
 * The smoke of a cannon and the spark its ball bursts in, at the depth of the fixtures.
 *
 * The engine draws both by the floor they are on, and the lower floor's level lies behind the
 * room's own picture here, so neither was ever seen. The cartridge shows both over the walls.
 */
uint8 GbaAlttp_FixtureEffectOamFlags(uint8 flags) {
  return GbaAlttp_RoomHasFixtures() ? flags | kOamPriorityMask : flags;
}
