/* @layer core-game-hooks @kind native */
// What a won round gives in a seed. Both games read the result lists the minigames share
// (minigames/minigame_lists.h): one result after every so many rounds won in a row, an item of the seed or
// a small thing. The save counts the results, so a loaded state never gives one twice. Without a list
// nothing here does anything.
#include "grove_internal.h"

bool GroveItems_Give(bool dark) {
  int game = dark ? kMinigame_GrovePots : kMinigame_GroveBall;
  if (g_grove->given || !MinigameList_On(game)) return false;
  g_grove->given = 1;
  if (g_grove->round % Grove_PrizeEvery(dark) != 0) return false;
  return MinigameList_HandOver(game, MinigameList_Next(game, 0));
}
