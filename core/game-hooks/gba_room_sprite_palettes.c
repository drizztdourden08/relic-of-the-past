/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"

#include "src/variables.h"

/**
 * The sprite palettes of a room of the second cartridge.
 *
 * A room header names one entry of a four byte table: the background colour set, then three
 * sprite palette numbers. The cartridge keeps the engine's 41 entries and adds three for this
 * dungeon (table 0x0822BC6C, read by the header routine at 0x08080E7C). The port gives every
 * room of the dungeon one appended engine entry for its background, so the three sprite
 * numbers of the room's own entry come from the extraction here, one triple per room.
 */
enum { kNumbersPerRoom = 3 };

void GbaAlttp_SelectRoomSpritePalettes(void) {
  if (!GbaAlttp_IsBankRoom(dungeon_room_index))
    return;
  int index = GbaAlttpFindRoom(dungeon_room_index);
  MemBlk numbers = GbaAlttpAsset(kGbaAssetRoomSpritePalettes);
  if (index < 0 || (size_t)(index + 1) * kNumbersPerRoom > numbers.size)
    return;
  const uint8 *room = numbers.ptr + index * kNumbersPerRoom;
  palette_sp0l = room[0];
  palette_sp5l = room[1];
  palette_sp6l = room[2];
}
