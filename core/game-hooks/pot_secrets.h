/* @layer core-game-hooks @kind native */
// What lies under the pots of a room, from the seed (pot_secrets.c).
#ifndef POT_SECRETS_H
#define POT_SECRETS_H

#include "src/types.h"

// The list of what the pots of |room| hold: the seed's own, or |original| when the seed leaves the
// room alone. Same form as the game's list, a map position and a secret number each, ended by 0xffff.
const uint8 *GameHook_RoomSecrets(uint16 room, const uint8 *original);

#endif  // POT_SECRETS_H
