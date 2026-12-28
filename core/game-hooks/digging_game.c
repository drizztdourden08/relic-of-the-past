/* @layer core-game-hooks @kind native */
// The digging game's odds and number of digs, drawn by a seed (kDiggingGame_Gate).
//
// The vendored game gives its main prize when a dig rolls the prize's slot (one in 8), at least 25
// digs were made in this game, and a second roll wins (one in 4). The hook answers the last two. The
// small prizes, the first roll, the once-per-game rule and the prize itself stay in the vendored code.
//
// The odds are a count out of 256 the second roll has to stay below, so 64 is the vendored one in 4.
// Values that would make the game harder than the vendored one are refused: a game lasts about 30
// digs, so a later first dig or lower odds could leave a location out of reach.
//
// Both values are session state the host arms again from the seed, so no save byte and no save state
// carries them. With the bit clear or nothing armed, the vendored test runs, and in its own order: a
// dig below the limit returns before the second roll is drawn, so the random numbers stay in step.
#include "game_hooks_internal.h"
#include "digging_game.h"

enum {
  kVendoredDigs = 25,
  kVendoredOdds = 64,
  kOddsWhole = 256,
};

static uint8 g_first_dig;
static uint16 g_odds;

EMSCRIPTEN_KEEPALIVE
int WasmSetDiggingGame(int first_dig, int odds) {
  bool fair = first_dig > 0 && first_dig <= kVendoredDigs && odds >= kVendoredOdds && odds <= kOddsWhole;
  g_first_dig = fair ? (uint8)first_dig : 0;
  g_odds = fair ? (uint16)odds : 0;
  return fair;
}

EMSCRIPTEN_KEEPALIVE
void WasmClearDiggingGame(void) {
  g_first_dig = 0;
  g_odds = 0;
}

bool GameHook_DiggingGameWins(uint8 digs) {
  if (!(enhanced_features4 & kDiggingGame_Gate) || g_first_dig == 0)
    return digs >= kVendoredDigs && !(GetRandomNumber() & 3);
  return digs >= g_first_dig && GetRandomNumber() < g_odds;
}
