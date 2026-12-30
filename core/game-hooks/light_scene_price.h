/* @layer core-game-hooks @kind native */
// The price below a good on a shelf. The game draws it as part of the good, but it is writing on the
// counter: it stands nowhere and throws no shadow (light_scene_cast.c).
#ifndef GAME_HOOKS_LIGHT_SCENE_PRICE_H
#define GAME_HOOKS_LIGHT_SCENE_PRICE_H

#include "src/types.h"

// True when the entry at |y| is the price row of the shelf sprite named by |owner| (ReplaceWatch_Owner).
bool LightPrice_Is(const uint8 *owner, uint8 y);

#endif  // GAME_HOOKS_LIGHT_SCENE_PRICE_H
