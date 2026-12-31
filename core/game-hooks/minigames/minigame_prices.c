/* @layer core-game-hooks @kind native */
// The price of a round, from a list the seed makes (kSeedTables_Gate).
//
// The host sends the prices of the rounds in order and the lines that go with them. The number of
// rounds paid for is kept in the save, so the price the player hears is the price he pays, and a price
// that changes at every try or rises is only a longer list. After its end the last |tail| prices come
// again. Paying is the ponds' own (demand_payment.c), so a pond and a game take a bomb the same way.
#include "game_hooks_internal.h"
#include "seed_refusal.h"
#include "demand_payment.h"
#include "save_bytes.h"
#include "seed_tables.h"
#include "minigame_prices.h"

enum { kMaxPrices = 64,
       kPriceBytes = 8 };

typedef struct {
  PondDemand demand;
  int16 ask, refuse;
} MinigamePrice;

static MinigamePrice g_prices[kMinigames][kMaxPrices];
static int g_price_count[kMinigames], g_price_tail[kMinigames];

static uint8 *RoundsPaid(int game) {
  return &g_ram[Minigame_InGrove(game) ? SRM_GROVE_TRIES + game - kMinigame_GroveBall : SRM_MINIGAME_ROUNDS + game];
}

EMSCRIPTEN_KEEPALIVE
void WasmClearMinigamePrices(void) {
  memset(g_price_count, 0, sizeof(g_price_count));
}

// Eight bytes per round, low byte first: kind and native id (pond_demands.h), amount, the message id of
// the question, the message id of the refusal (0xffff for none).
EMSCRIPTEN_KEEPALIVE
int WasmSetMinigamePrices(int game, const uint8 *bytes, int len, int tail) {
  int count = len / kPriceBytes;
  if (game < 0 || game >= kMinigames || bytes == NULL || len % kPriceBytes != 0) return SeedRefusal_Tell(kSeedTable_Minigames);
  if (count <= 0 || count > kMaxPrices || tail <= 0 || tail > count) return SeedRefusal_Tell(kSeedTable_Minigames);
  for (int i = 0; i < count; i++) {
    const uint8 *b = bytes + i * kPriceBytes;
    if (b[0] > kPondDemand_Item) return SeedRefusal_Tell(kSeedTable_Minigames);
    g_prices[game][i] = (MinigamePrice){
      {b[0], b[1], (uint16)(b[2] | b[3] << 8)}, (int16)(b[4] | b[5] << 8), (int16)(b[6] | b[7] << 8)};
  }
  g_price_count[game] = count;
  g_price_tail[game] = tail;
  return 1;
}

static const MinigamePrice *NextPrice(int game) {
  int count = g_price_count[game], at = *RoundsPaid(game);
  if (!(enhanced_features4 & kSeedTables_Gate) || count == 0) return NULL;
  if (at >= count) at = count - g_price_tail[game] + (at - count) % g_price_tail[game];
  return &g_prices[game][at];
}

int GameHook_MinigameQuestion(int game, int vendored) {
  const MinigamePrice *price = NextPrice(game);
  return price != NULL && price->ask >= 0 ? price->ask : vendored;
}

bool GameHook_MinigameCanPay(int game, int rupees) {
  const MinigamePrice *price = NextPrice(game);
  if (price == NULL) return link_rupees_goal >= rupees;
  return price->demand.kind == kPondDemand_None || DemandCanPay(&price->demand);
}

void GameHook_MinigamePay(int game, int rupees) {
  const MinigamePrice *price = NextPrice(game);
  if (price == NULL) {
    link_rupees_goal -= rupees;
    return;
  }
  DemandTake(&price->demand);
  // The clearing counts every game it plays, also the ones without a price (grove_save.c).
  if (!Minigame_InGrove(game) && *RoundsPaid(game) < 0xff) ++*RoundsPaid(game);
}

bool GameHook_MinigameTakeFee(int game, int rupees) {
  if (!GameHook_MinigameCanPay(game, rupees)) return false;
  GameHook_MinigamePay(game, rupees);
  return true;
}

int GameHook_MinigameRupees(int game, int other) {
  const MinigamePrice *price = NextPrice(game);
  return price != NULL && price->demand.kind == kPondDemand_Rupees && price->demand.amount != 0 ? price->demand.amount : other;
}

int GameHook_MinigameRefusal(int game, int vendored) {
  const MinigamePrice *price = NextPrice(game);
  bool said_no = choice_in_multiselect_box != 0;
  return price != NULL && !said_no && price->refuse >= 0 ? price->refuse : vendored;
}
