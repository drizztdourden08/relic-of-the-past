/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"

#include "src/misc.h"
#include "src/variables.h"

/**
 * The second cartridge's sound numbers, for code ported from it.
 *
 * The cartridge does not use the engine's three sound sets. It has one list of its own
 * (table 0x08198C94, four bytes per sound, numbers 0x00 to 0x84), so a number read from its
 * code means nothing to the engine and several are above anything a set holds. No table on
 * the cartridge pairs the two lists. Each pair below was found by comparing a cartridge
 * routine with the engine routine it was made from: the same sprite, the same moment, one
 * number on each side. A number with set 0 has no proven pair yet and stays silent.
 */
enum { kNoSet = 0 };

typedef struct SoundPair {
  uint8 cartridge;
  uint8 set;
  uint8 id;
} SoundPair;

static const SoundPair kSoundPairs[] = {
  {0x12, 3, 0x2f}, {0x1c, 2, 0x08}, {0x1e, 2, 0x0b}, {0x2d, 2, 0x35}, {0x3b, 3, 0x25},
  {0x47, 3, 0x1d}, {0x55, 3, 0x17}, {0x58, 3, 0x07}, {0x5a, 3, 0x27}, {0x5c, 3, 0x29},
  {0x5f, 3, 0x36}, {0x62, 2, 0x30}, {0x64, 3, 0x1e}, {0x68, 2, 0x02}, {0x6a, 2, 0x04},
  {0x6c, 2, 0x20}, {0x6d, 2, 0x1f}, {0x6e, 2, 0x28}, {0x70, 3, 0x0b}, {0x79, 3, 0x32},
  // The shield being taken. No engine routine shares this moment, so it borrows the sound
  // the engine plays when its own thief takes something.
  {0x5d, 1, 0x26},
  // Used by the dungeon's added sprites only, so there is no engine routine to compare with.
  {0x1a, kNoSet, 0}, {0x24, kNoSet, 0}, {0x60, kNoSet, 0}, {0x6b, kNoSet, 0}, {0x78, kNoSet, 0},
};

bool GbaAlttp_FindSound(uint8 cartridge_id, uint8 *set, uint8 *id) {
  for (size_t i = 0; i < sizeof(kSoundPairs) / sizeof(kSoundPairs[0]); i++) {
    if (kSoundPairs[i].cartridge == cartridge_id && kSoundPairs[i].set != kNoSet) {
      *set = kSoundPairs[i].set;
      *id = kSoundPairs[i].id;
      return true;
    }
  }
  return false;
}

void GbaAlttp_SpriteSound(int k, uint8 cartridge_id) {
  uint8 set, id;
  if (!GbaAlttp_FindSound(cartridge_id, &set, &id))
    return;
  if (set == 1)
    SpriteSfx_QueueSfx1WithPan(k, id);
  else if (set == 2)
    SpriteSfx_QueueSfx2WithPan(k, id);
  else
    SpriteSfx_QueueSfx3WithPan(k, id);
}
