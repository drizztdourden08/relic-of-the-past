/* @layer core-game-hooks @kind native */
/**
 * The fade between two rooms of the second cartridge's dungeon.
 *
 * The engine takes the picture down to black before it scrolls to or from a room whose header has
 * the lights-out bit, and brings it back behind the door. The cartridge sets that bit on six rooms
 * of this dungeon, though only one of them is dark, so nearly every door here fades. The bit would
 * also make the engine darken the room, so the header carries it in a place of its own (the top
 * bit of byte 8, which the engine never reads).
 *
 * The engine fades when the room ahead or the room behind has the bit. Marking the room behind
 * alone asks for the fade and leaves the new room as bright as it is. The mark is written again
 * with every room header, so it never outlives the next door.
 */
#include "gba_alttp_internal.h"

#include "src/variables.h"

enum { kFadeByte = 8,
       kFadeFlag = 0x80 };

static bool RoomFades(uint16 room) {
  const uint8 *header = GbaAlttp_GetRoomHeader(room);
  return header != NULL && (header[kFadeByte] & kFadeFlag) != 0;
}

void GbaAlttp_FadeBetweenRooms(void) {
  if (GbaAlttp_IsBankRoom(dungeon_room_index))
    dung_want_lights_out_copy = RoomFades(dungeon_room_index) || RoomFades(dungeon_room_index_prev);
}
