/* @layer core-game-hooks @kind native */
// The game's own way of handing over an item, without the switch of one feature (receipt_grant.c). Who
// calls this has asked its own switch before.
#ifndef GAME_HOOKS_RECEIPT_NOW_H
#define GAME_HOOKS_RECEIPT_NOW_H

#include "src/types.h"

// Whether the player walks freely, so a hold-up or a box of text can begin.
bool Receipt_PlayerIsFree(void);

// Gives |item_id| with the hold-up, the picture and the line. False when it was refused.
bool Receipt_GiveNow(int item_id);

#endif  // GAME_HOOKS_RECEIPT_NOW_H
