/* @layer core-game-hooks @kind native */
// What the block puzzle of the Ice Palace needs beside its objects (ice_puzzle_room.c): the rule of the
// south door, the two blocks that move down one floor, and the hidden things under the pots.
#include "handheld.h"
#include "ice_puzzle.h"
#include "world.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"

enum {
  kSecretBytes = 3,
  kSecretsEnd = 0xffff,
  kMaxSecrets = 8,
  kSwitchUnderPot = 0x88,
  kFind_FullMagic = 13,
  kMovedBlocks = 2,
};

typedef struct {
  int slot;  // in the game's list of push blocks, where each has its room and place
  uint16 upstairs, downstairs;
} MovedBlock;

static const MovedBlock kBlocks[kMovedBlocks] = {
  {30, 0x1858, 0x165a},
  {61, 0x5764, 0x165e},
};

static const uint16 kJarPlaces[] = {0x1c4c, 0x1c70};

void GameHook_IcePuzzleHeader(void) {
  if (dungeon_room_index == kIce_BlockRoom && Handheld(kHandheld_IcePuzzle)) dung_hdr_tag[0] = 0;
}

void GameHook_IcePuzzleBlocks(void) {
  if (dungeon_room_index != kIce_BlockRoom && dungeon_room_index != kIce_UpperRoom) return;
  bool puzzle = Handheld(kHandheld_IcePuzzle) != 0;
  for (int i = 0; i < kMovedBlocks; i++) {
    const MovedBlock *moved = &kBlocks[i];
    MovableBlockData *block = &movable_block_datas[moved->slot];
    if (puzzle && block->room == kIce_UpperRoom) {
      block->room = kIce_BlockRoom;
      block->tilemap = moved->downstairs;
    } else if (!puzzle && block->room == kIce_BlockRoom && block->tilemap == moved->downstairs) {
      block->room = kIce_UpperRoom;
      block->tilemap = moved->upstairs;
    }
  }
}

static uint8 *PutSecret(uint8 *out, uint16 place, uint8 find) {
  WORD(out[0]) = place;
  out[2] = find;
  return out + kSecretBytes;
}

const uint8 *GameHook_IceRoomSecrets(uint16 room, const uint8 *list) {
  static uint8 changed[(kMaxSecrets + countof(kJarPlaces) + 1) * kSecretBytes];
  bool puzzle = Handheld(kHandheld_IcePuzzle) != 0, jars = Handheld(kHandheld_MoreIceMagic) != 0;
  if (room != kIce_BlockRoom || (!puzzle && !jars)) return list;
  uint8 *out = changed;
  for (int i = 0; i < kMaxSecrets && WORD(list[0]) != kSecretsEnd; i++, list += kSecretBytes)
    if (!puzzle || list[2] != kSwitchUnderPot) out = PutSecret(out, WORD(list[0]), list[2]);
  for (int i = 0; jars && i < countof(kJarPlaces); i++) out = PutSecret(out, kJarPlaces[i], kFind_FullMagic);
  PutSecret(out, kSecretsEnd, 0);
  return changed;
}
