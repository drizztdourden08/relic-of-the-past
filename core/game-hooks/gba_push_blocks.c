/* @layer core-game-hooks @kind native */
/**
 * The blocks Link can push in this dungeon.
 *
 * A pushable block is not part of a room's picture. The engine walks one table of room and
 * position for the whole game when a room loads, draws each block of that room and remembers
 * the floor under it. The cartridge's table (ROM 0x08163430) goes on past the base game's
 * entries with four blocks of this dungeon, and its walk ends that much later.
 *
 * The entries go in behind the base ones, where the engine's buffer holds bytes nothing reads,
 * so a block's slot number leads back to its own entry as it does for every other block.
 */
#include "gba_alttp_internal.h"

#include <string.h>

#include "src/dungeon.h"
#include "src/variables.h"

enum {
  /* The engine's own count, and the room its buffer has before the torch table. */
  kBaseBlocks = 99,
  kBlockSlots = 128,
  kSlotBytes = sizeof(MovableBlockData),
};

static int BlockCount(void) {
  if (!GbaAlttp_IsAvailable() || !GbaAlttp_IsExtraDungeonEnabled())
    return 0;
  int count = (int)(GbaAlttpAsset(kGbaAssetPushBlocks).size / kSlotBytes);
  return count <= kBlockSlots - kBaseBlocks ? count : 0;
}

/** Put this dungeon's blocks back at their places, when the engine does so with its own. */
void GbaAlttp_AppendPushBlocks(void) {
  int count = BlockCount();
  if (count != 0)
    memcpy(&movable_block_datas[kBaseBlocks], GbaAlttpAsset(kGbaAssetPushBlocks).ptr, count * kSlotBytes);
}

/** Draw and count the blocks of a baked room, after its pots as the engine's loader does. */
void GbaAlttp_RegisterPushBlocks(uint16 room) {
  int end = kBaseBlocks + BlockCount();
  for (int i = kBaseBlocks; i < end; i++) {
    if (movable_block_datas[i].room == room)
      DrawObjects_PushableBlock(movable_block_datas[i].tilemap, (uint16)(i * kSlotBytes));
  }
}
