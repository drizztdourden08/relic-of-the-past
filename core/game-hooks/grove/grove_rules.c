/* @layer core-game-hooks @kind native */
// The rules of the two games: the ones of the plain game, or what a seed set. A seed's rules are session
// state the host arms again from the seed, so no save byte and no save state carries them. The numbers
// a game draws then come from the seed and from how often it was played, so every player of the seed
// sees the same throws and moves, and loading a state changes nothing.
#include "grove_internal.h"

enum {
  kMostPrices = 20,
  kPlainPrice = 20,
  kStream = 0x9e37,
};

static const GroveBallRules kPlainBall = {.opens = kGroveOpens_Bird, .balls = 3, .speed = 100, .speed_up = 16, .choice = true};
static const GrovePotRules kPlainPots = {
  .opens = kGroveOpens_Bird,
  .fewest = 3,
  .most = 6,
  .moves = 6,
  .most_moves = 24,
  .tricks = kGroveTrick_All,
  .pays = 2,
  .own_stake = true,
};

typedef struct PriceList {
  uint8 count;
  uint16 price[kMostPrices];
} PriceList;

static bool g_seeded;
static uint32 g_seed;
static GroveBallRules g_ball;
static GrovePotRules g_pots;
static PriceList g_prices[2];

const GroveBallRules *Grove_BallRules(void) { return g_seeded ? &g_ball : &kPlainBall; }
const GrovePotRules *Grove_PotRules(void) { return g_seeded ? &g_pots : &kPlainPots; }

// What a game costs this time. The last price of a list stays for every game after it.
int Grove_Price(bool dark) {
  const PriceList *list = &g_prices[dark];
  if (!g_seeded || list->count == 0) return kPlainPrice;
  int at = g_ram[SRM_GROVE_TRIES + dark];
  return list->price[at < list->count ? at : list->count - 1];
}

// Starts the stream of a game that begins, after it was counted.
void Grove_Seed(void) {
  bool dark = Grove_InDark();
  if (!g_seeded) {
    g_grove->rng = (uint16)(GetRandomNumber() | frame_counter << 8);
    return;
  }
  uint32 mix = g_seed ^ (uint32)(g_ram[SRM_GROVE_TRIES + dark] * 2 + dark + 1) * 0x01000193u;
  mix ^= mix >> 15;
  mix *= 0x2c1b3c6du;
  g_grove->rng = (uint16)(mix ^ mix >> 16);
  if (g_grove->rng == 0) g_grove->rng = kStream;
}

EMSCRIPTEN_KEEPALIVE
void WasmClearGroveRules(void) {
  g_seeded = false;
  memset(g_prices, 0, sizeof(g_prices));
  GroveItems_Clear();
}

// Starts a seed's rules. Both games keep the plain ones until their own call.
EMSCRIPTEN_KEEPALIVE
void WasmStartGroveRules(uint32 seed) {
  WasmClearGroveRules();
  g_seed = seed;
  g_ball = kPlainBall;
  g_pots = kPlainPots;
  g_seeded = true;
}

EMSCRIPTEN_KEEPALIVE
void WasmSetGroveBallRules(int opens, int balls, int speed, int speed_up, int choice) {
  g_ball = (GroveBallRules){(uint8)clampi(opens, 0, kGroveOpens_Bird), (uint8)clampi(balls, 1, 6), (uint8)clampi(speed, 50, 200),
                            (uint8)clampi(speed_up, 0, 100), choice != 0};
}

EMSCRIPTEN_KEEPALIVE
void WasmSetGrovePotRules(int opens, int fewest, int most, int moves, int most_moves, int tricks, int pays, int own_stake) {
  int least = clampi(fewest, 3, kGrove_MaxPots);
  int first = clampi(moves, 1, 40);
  g_pots = (GrovePotRules){(uint8)clampi(opens, 0, kGroveOpens_Bird), (uint8)least, (uint8)clampi(most, least, kGrove_MaxPots),
                           (uint8)first, (uint8)clampi(most_moves, first, 40), (uint8)(tricks & kGroveTrick_All),
                           (uint8)clampi(pays, 2, 3), own_stake != 0};
}

// Adds the price of the next game of a list, the ball's (0) or the pots' (1).
EMSCRIPTEN_KEEPALIVE
void WasmAddGrovePrice(int game, int rupees) {
  if (game < 0 || game > 1 || g_prices[game].count >= kMostPrices) return;
  g_prices[game].price[g_prices[game].count++] = (uint16)clampi(rupees, 0, 999);
}
