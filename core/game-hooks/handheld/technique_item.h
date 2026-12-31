/* @layer core-game-hooks @kind native */
// The sword technique as an item of a seed (technique_item.c).
#ifndef HANDHELD_TECHNIQUE_ITEM_H
#define HANDHELD_TECHNIQUE_ITEM_H

#include "src/types.h"

// The receive id, in the free span above the prize ids (dungeon_item_ids.h). Mirror:
// packages/game-data/src/data/sword-technique/.
#define TECHNIQUE_ITEM_ID 0x87

// Its number among the pictures of foreign_icon.c, past the ones the host loads and the piece.
#define FOREIGN_ICON_TECHNIQUE 17

bool TechniqueItem_IsId(uint8 item);
// The same against the switch the host asked for, which counts one frame later.
bool TechniqueItem_IsRequested(uint8 item);

// The four tiles of the picture in the decode slot's order (technique_picture.c).
const uint8 *TechniqueItem_Picture(void);

#endif  // HANDHELD_TECHNIQUE_ITEM_H
