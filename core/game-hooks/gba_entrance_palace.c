/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"

#include "src/assets.h"
#include "src/variables.h"

/**
 * The palace byte of the entrance into the second cartridge's dungeon.
 *
 * The cartridge's entrance record (records at 0x08150EC4, 44 bytes each, palace byte at 32)
 * gives this dungeon no palace number: the byte is 0xFF, the value of a cave or a house. The
 * game then keeps no map, no key count and no dungeon items for its rooms, the mirror does
 * not lead back to its door, and a restart after a death is outside.
 *
 * The base game's table is built without the cartridge, so its record of this entrance holds
 * a number of the port's own. The byte the cartridge has is extracted into the supplement and
 * handed out here. Every entrance that does not lead into this dungeon keeps |engine_palace|,
 * and so does this one without the extra dungeon.
 */
uint8 GbaAlttp_EntrancePalace(int entrance, uint8 engine_palace) {
  MemBlk palace = GbaAlttpAsset(kGbaAssetEntrancePalace);
  size_t entrances = kEntranceData_rooms_SIZE / sizeof(uint16);
  if (entrance < 0 || (size_t)entrance >= entrances || palace.size == 0)
    return engine_palace;
  return GbaAlttp_IsBankRoom(kEntranceData_rooms[entrance]) ? palace.ptr[0] : engine_palace;
}
