/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"

#include "src/assets.h"
#include "src/misc.h"
#include "src/variables.h"

/**
 * The second cartridge's sound numbers, for code ported from it.
 *
 * The cartridge does not use the engine's three sound sets. It has one list of its own
 * (table 0x08198C94, four bytes per sound, numbers 0x00 to 0x84), so a number read from its
 * code means nothing to the engine and several are above anything a set holds. No table on
 * the cartridge pairs the two lists. Each pair below was found by comparing a cartridge
 * routine with the engine routine it was made from: the same sprite or the same player
 * move, the same moment, one number on each side. A number that is not listed, or has set 0,
 * has no proven pair: it is played from the cartridge's samples (gba_tones.c) if they were
 * extracted, and stays silent if not.
 */
enum { kNoSet = 0 };

typedef struct SoundPair {
  uint8 cartridge;
  uint8 set;
  uint8 id;
} SoundPair;

static const SoundPair kSoundPairs[] = {
  {0x12, 3, 0x2f},
  {0x1c, 2, 0x08},
  {0x1e, 2, 0x0b},
  {0x2d, 2, 0x35},
  {0x3b, 3, 0x25},
  {0x47, 3, 0x1d},
  {0x55, 3, 0x17},
  {0x58, 3, 0x07},
  {0x5a, 3, 0x27},
  {0x5c, 3, 0x29},
  {0x5f, 3, 0x36},
  {0x62, 2, 0x30},
  {0x64, 3, 0x1e},
  {0x68, 2, 0x02},
  {0x6a, 2, 0x04},
  {0x6c, 2, 0x20},
  {0x6d, 2, 0x1f},
  {0x6e, 2, 0x28},
  {0x70, 3, 0x0b},
  {0x79, 3, 0x32},
  // The six below are played by the dungeon's added sprites, and by base game code as well:
  // 0x1a the dash wind-up (0x08098FA8), 0x24 the shovel's dig (0x080A290E), 0x5d the Cane of
  // Byrna's start (0x080A30AE) and the hand that takes the player (0x080FE08E), 0x60 a boss
  // starting to die (0x080ED8BE), 0x6b a medallion's charge (0x0809C210) and 0x78 the dash
  // bouncing off a wall (0x080994A6).
  {0x1a, 2, 0x23},
  {0x24, 2, 0x12},
  {0x5d, 3, 0x2a},
  {0x60, 3, 0x22},
  {0x6b, 3, 0x23},
  {0x78, 3, 0x03},
  // The six below are played by the last fight, and by base game code as well: 0x0d the player
  // landing (0x08099AE6, 0x0809AC52), 0x0f and 0x29 the Quake medallion's steps 10 and 11
  // (0x0809C4BA, 0x0809C4C6), 0x14 and 0x15 the cape going on and off, each after its puff of
  // smoke (0x08098808, 0x08098B52), and 0x1d the boomerang in flight (0x08121D14).
  // Sounds 0x4e and 0x4f of that fight's sword scene are played by no base game code
  // (0x08124F7C and 0x08125180 are their only users), so they have no pair and come from gba_tones.c.
  {0x0d, 2, 0x21},
  {0x0f, 2, 0x2c},
  {0x14, 2, 0x14},
  {0x15, 2, 0x15},
  {0x1d, 2, 0x09},
  {0x29, 2, 0x0c},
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

// The engine's music number for an entrance. The cartridge numbers its music differently
// (entrance records at 0x08150EC4, 44 bytes each, music at byte 40), so the number in this
// dungeon's record cannot be used as it is. The extraction looks up a base game entrance with
// the same cartridge number and stores the engine's number of that one. Every entrance that
// does not lead into this dungeon keeps |engine_music|.
uint8 GbaAlttp_EntranceMusic(int entrance, uint8 engine_music) {
  uint8 music = GbaAlttp_DungeonMusic();
  size_t entrances = kEntranceData_rooms_SIZE / sizeof(uint16);
  if (entrance < 0 || (size_t)entrance >= entrances || music == 0)
    return engine_music;
  return GbaAlttp_IsBankRoom(kEntranceData_rooms[entrance]) ? music : engine_music;
}

// The engine's number of this dungeon's music, 0 (no change of music) without it.
uint8 GbaAlttp_DungeonMusic(void) {
  MemBlk music = GbaAlttpAsset(kGbaAssetEntranceMusic);
  return music.size == 0 ? 0 : music.ptr[0];
}

void GbaAlttp_SpriteSound(int k, uint8 cartridge_id) {
  uint8 set, id;
  if (!GbaAlttp_FindSound(cartridge_id, &set, &id)) {
    GbaAlttp_PlayTone(k, cartridge_id);
    return;
  }
  if (set == 1)
    SpriteSfx_QueueSfx1WithPan(k, id);
  else if (set == 2)
    SpriteSfx_QueueSfx2WithPan(k, id);
  else
    SpriteSfx_QueueSfx3WithPan(k, id);
}
