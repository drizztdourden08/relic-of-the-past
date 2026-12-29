/* @layer core-game-hooks @kind native */
// An item that would switch the module although the A button of this frame opened a message
// (message_items.c). Call sites: player.c, LinkItem_Bottle and LinkItem_Mirror.
#ifndef MESSAGE_ITEMS_H
#define MESSAGE_ITEMS_H

#include "src/types.h"

bool GameHook_PotionWaitsForMessage(uint8 content);
bool GameHook_MirrorWaitsForMessage(void);

#endif  // MESSAGE_ITEMS_H
