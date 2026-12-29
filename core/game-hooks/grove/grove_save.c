/* @layer core-game-hooks @kind native */
// What the save remembers of the two games: the best run of each, the first wins, and how often each
// was played (save_bytes.h, SRM_GROVE_*). Also the Rupees a host hands over.
#include "grove_internal.h"

enum { kMostRounds = 99 };

int Grove_Best(bool dark) { return g_ram[SRM_GROVE_BEST + dark]; }

void Grove_NoteBest(bool dark, int rounds) {
  if (rounds > kMostRounds) rounds = kMostRounds;
  if (rounds > Grove_Best(dark)) g_ram[SRM_GROVE_BEST + dark] = (uint8)rounds;
}

// True once per file and game: the first win of a kind was not taken before, and is now.
bool Grove_FirstWin(bool dark) {
  uint8 bit = dark ? 2 : 1;
  if (g_ram[SRM_GROVE_FIRST] & bit) return false;
  g_ram[SRM_GROVE_FIRST] |= bit;
  return true;
}

void Grove_CountTry(bool dark) { g_ram[SRM_GROVE_TRIES + dark]++; }

// The counter runs up to it, and stops at what the wallet holds (hud.c).
void Grove_Pay(int rupees) { link_rupees_goal += rupees; }
