/* @layer core-game-hooks @kind native */
// What lies under a bush, from the seed (bush_secrets.c).
#ifndef BUSH_SECRETS_H
#define BUSH_SECRETS_H

#include "src/types.h"

// What the seed puts under the thing at map position |pos| of this area: a secret number the game
// knows, or -1 to let the vendored list answer. The practice field's own answer comes first.
int GameHook_SecretUnder(uint16 pos);

// Whether that answer always appears. The vendored game shows only half of what it finds outdoors.
bool GameHook_SecretIsSure(void);

#endif  // BUSH_SECRETS_H
