/* @layer core-game-hooks @kind native */
/**
 * Base rooms the cartridge adds people to.
 *
 * The cartridge's own sprite list of such a room replaces the room's list while the extra
 * dungeon is on. With the dungeon off, or without the second cartridge, the room loads the
 * list it always had and nothing of the riddle quest exists.
 */
#include "gba_alttp_internal.h"

enum {
  kRoomIdsEntry = 0,
  kFirstListEntry = 1,
};

bool GbaAlttpQuestOn(void) {
  return GbaAlttp_IsAvailable() && GbaAlttp_IsExtraDungeonEnabled();
}

const uint8 *GbaAlttpQuestRoomSprites(uint16 room) {
  if (!GbaAlttpQuestOn())
    return NULL;
  MemBlk rooms = GbaAlttpAsset(kGbaAssetQuestRooms);
  MemBlk ids = FindIndexInMemblk(rooms, kRoomIdsEntry);
  for (size_t i = 0; i * 2 + 1 < ids.size; i++) {
    if ((uint16)(ids.ptr[i * 2] | ids.ptr[i * 2 + 1] << 8) == room)
      return FindIndexInMemblk(rooms, kFirstListEntry + i).ptr;
  }
  return NULL;
}
