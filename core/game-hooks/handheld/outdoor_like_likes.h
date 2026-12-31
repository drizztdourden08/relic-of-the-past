/* @layer core-game-hooks @kind native */
// Four Like Likes on the screen of the shield shop in the Dark World (kHandheld_OutdoorLikeLikes).
// The creature itself is the palace's (gba_like_like.c), under the same borrowed type.
#ifndef OUTDOOR_LIKE_LIKES_H
#define OUTDOOR_LIKE_LIKES_H

#include "src/types.h"

/** True while the player is on their screen and they live there. */
bool OutdoorLikeLikes_Here(void);

/** Adds them to the area's list. Call site: Overworld_LoadSprites (sprite.c). */
void GameHook_OutdoorLikeLikesPlace(void);

#endif  // OUTDOOR_LIKE_LIKES_H
