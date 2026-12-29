/* @layer core-game-hooks @kind native */
// The archery game of a seed (archery_goals.c): its items, its arrows, its targets and its pay.
#ifndef MINIGAMES_ARCHERY_GOALS_H
#define MINIGAMES_ARCHERY_GOALS_H

#include "src/types.h"

// Called as the arrows of a round are handed out: how many there are.
uint8 GameHook_ArcheryArrows(uint8 vendored);
// The arrows the host's sign shows. It has room for five.
int GameHook_ArcheryArrowsShown(int left);
// Called for every good target hit, after the hits in a row were counted.
void GameHook_ArcheryHit(void);
// The Rupees for the |streak|th hit in a row.
uint16 GameHook_ArcheryPay(uint8 streak, uint8 vendored);
// Draws that amount over target |k|. False to leave the vendored picture.
bool GameHook_ArcheryDrawPay(int k);
// Called once the round is over: hands over an item that was earned. True when one was.
bool GameHook_ArcheryGives(void);
// Called after the targets were set up.
void GameHook_ArcheryTargets(void);

#endif  // MINIGAMES_ARCHERY_GOALS_H
