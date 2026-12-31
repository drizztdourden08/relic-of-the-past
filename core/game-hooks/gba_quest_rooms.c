/* @layer core-game-hooks @kind native */
/**
 * Base rooms the cartridge adds people to.
 *
 * The cartridge's own sprite list of such a room replaces the room's list while the riddles are
 * on (kHandheld_LumberjackRiddles). With them off, or without the second cartridge, the room
 * loads the list it always had and nothing of the riddle quest exists.
 */
#include "gba_alttp_internal.h"
#include "handheld/handheld.h"
#include "src/variables.h"

enum {
  kRoomIdsEntry = 0,
  kFirstListEntry = 1,
};

bool GbaAlttpQuestOn(void) {
  return GbaAlttp_IsAvailable() && Handheld(kHandheld_LumberjackRiddles) != 0;
}

static const uint8 *ListOf(uint16 room) {
  MemBlk rooms = GbaAlttpAsset(kGbaAssetQuestRooms);
  MemBlk ids = FindIndexInMemblk(rooms, kRoomIdsEntry);
  for (size_t i = 0; i * 2 + 1 < ids.size; i++) {
    if ((uint16)(ids.ptr[i * 2] | ids.ptr[i * 2 + 1] << 8) == room)
      return FindIndexInMemblk(rooms, kFirstListEntry + i).ptr;
  }
  return NULL;
}

const uint8 *GbaAlttpQuestRoomSprites(uint16 room) {
  return GbaAlttpQuestOn() ? ListOf(room) : NULL;
}

bool GbaAlttpQuestGuestLeaves(int k) {
  if (GbaAlttpQuestOn() || !player_is_indoors || ListOf(dungeon_room_index) == NULL)
    return false;
  sprite_state[k] = 0;
  return true;
}
