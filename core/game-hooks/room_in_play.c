/* @layer core-game-hooks @kind native */
// Some tricks (a potion or a cane block on the frame of a door) count the next room while the old one stays
// loaded. The game then opens the next room's chests with the old room's lids and writes the old room's flags
// over the next one's, so a chest there counts as emptied and its item is gone. In a seed that item may be the
// one everything waits for. The game keeps the number of the loaded room next to the counted one, and a seed goes
// by that. The two are the same in all other play. Moving about still goes by the counted room: the tricks stay.
#include "room_in_play.h"
#include "src/features.h"
#include "src/variables.h"

uint16 GameHook_RoomInPlay(void) {
  bool seed = (enhanced_features3 & kFeatures3_ItemOverrides) != 0;
  return seed && player_is_indoors ? dungeon_room_index2 : dungeon_room_index;
}
