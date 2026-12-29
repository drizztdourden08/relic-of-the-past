/* @layer core-game-hooks @kind native */
// What a round of a minigame costs (minigame_prices.c). game_hooks.h includes it for the seams of the
// people who run the games.
#ifndef MINIGAMES_MINIGAME_PRICES_H
#define MINIGAMES_MINIGAME_PRICES_H

#include "src/types.h"
#include "minigame_lists.h"

// The yes/no line that names the price of the next round, or |vendored|.
int GameHook_MinigameQuestion(int game, int vendored);
// True when the player can pay the next round. |rupees| is the vendored fee. Pure.
bool GameHook_MinigameCanPay(int game, int rupees);
// Takes the payment and counts the round. Only after GameHook_MinigameCanPay said yes.
void GameHook_MinigamePay(int game, int rupees);
// Both in one step, for a host that tests and takes in one expression.
bool GameHook_MinigameTakeFee(int game, int rupees);
// The Rupees the next round costs, |other| when its price is something else or nothing, or no price is set.
int GameHook_MinigameRupees(int game, int other);
// The line for a round that is not played: what is missing after a yes, |vendored| after a no.
int GameHook_MinigameRefusal(int game, int vendored);

#endif  // MINIGAMES_MINIGAME_PRICES_H
