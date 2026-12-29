/* @layer core-game-hooks @kind native */
/**
 * The rooms of this dungeon whose pits hurt.
 *
 * The base game keeps a list of rooms where a fall costs health and puts Link back at the
 * door he came in by, instead of dropping him into the room below. The cartridge appends its
 * own rooms to that list (ROM 0x081676fe, past the base game's 57 entries); the extraction
 * carries those entries over.
 */
#include "gba_alttp_internal.h"

bool GbaAlttp_IsHurtPitRoom(uint16 room) {
  if (!GbaAlttp_IsPalaceRoom(room))
    return false;
  MemBlk rooms = GbaAlttpAsset(kGbaAssetHurtPitRooms);
  size_t count = rooms.size / sizeof(uint16);
  for (size_t i = 0; i < count; i++) {
    if (WORD(rooms.ptr[i * sizeof(uint16)]) == room)
      return true;
  }
  return false;
}
