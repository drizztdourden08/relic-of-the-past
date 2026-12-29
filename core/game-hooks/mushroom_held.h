/* @layer core-game-hooks @kind native */
// The Mushroom held together with the Magic Powder (mushroom_held.c). Included from
// game_hooks.h, so the vendored call sites see it through the one hook header.
#ifndef GAME_HOOKS_MUSHROOM_HELD_H
#define GAME_HOOKS_MUSHROOM_HELD_H

#include "src/types.h"

// misc.c's receipt, right before it applies |item| to its byte.
void GameHook_MushroomSlotReceipt(uint8 item);
// Whether a Mushroom is held; |vanilla_held| is the caller's own link_item_mushroom == 1.
bool GameHook_MushroomHeld(bool vanilla_held);
bool GameHook_PowderHeld(void);
bool GameHook_ShowInPouch(int value);
// What the slot byte reads once the witch has taken the Mushroom (vanilla: 0).
uint8 GameHook_MushroomSlotAfterWitch(void);
// The cheat console set the slot byte itself: nothing stays recorded behind it.
void GameHook_MushroomSlotSetExactly(void);

#endif  // GAME_HOOKS_MUSHROOM_HELD_H
