/* @layer core-game-hooks @kind native */
// What the save remembers of the two games: the best run of each, the first wins, and how often each
// was played (save_bytes.h, SRM_GROVE_*). Also the Rupees a host hands over.
#include "grove_internal.h"

enum {
  kBestShift = 10,       // above the bits of the seed's items (minigame_lists.c)
  kMostRounds = 31,
  kFirstWin = 1 << 15,
  kPlainWallet = 999,
};

static uint16 *Won(bool dark) { return (uint16 *)(g_ram + SRM_GROVE_WON + dark * 2); }

int Grove_Best(bool dark) { return *Won(dark) >> kBestShift & kMostRounds; }

void Grove_NoteBest(bool dark, int rounds) {
  if (rounds > kMostRounds) rounds = kMostRounds;
  if (rounds > Grove_Best(dark)) *Won(dark) = (uint16)((*Won(dark) & ~(kMostRounds << kBestShift)) | rounds << kBestShift);
}

// True once per file and game: the first win of a kind was not taken before, and is now.
bool Grove_FirstWin(bool dark) {
  if (*Won(dark) & kFirstWin) return false;
  *Won(dark) |= kFirstWin;
  return true;
}

void Grove_CountTry(bool dark) { g_ram[SRM_GROVE_TRIES + dark]++; }

// The counter runs up to it, and stops at what the wallet holds (hud.c).
void Grove_Pay(int rupees) { link_rupees_goal += rupees; }

int Grove_MostWon(int stake) {
  int most = GameHook_WalletMax(enhanced_features0 & kFeatures0_CarryMoreRupees ? kGrove_MostRupees : kPlainWallet);
  return most > stake ? most : stake;
}
