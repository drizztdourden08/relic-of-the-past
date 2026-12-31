/* @layer core-game-hooks @kind native */
// What lies under a pot, from the seed (the shared gate of the seed's tables).
//
// The host draws the pots of a room and hands them over once: room, map position, secret number. This
// file answers with a list of the same form as the game's, so keys, switches, holes and the memory of
// pots already looked under work as before. The host lists every pot of a room it changes, also those
// that hold nothing, and the memory of a pot is its place in that list. With the gate clear or no pot
// of the room in the table the game's own list is handed back.
#include "game_hooks_internal.h"
#include "seed_refusal.h"
#include "minigames/seed_tables.h"
#include "pot_secrets.h"

enum {
  kMostPots = 1100,
  kMostInRoom = 32,
  kBytesPerPot = 3,
  kListEnd = 0xffff,
};

typedef struct SeedPot {
  uint16 room, pos;
  uint8 secret;
} SeedPot;

static SeedPot g_pots[kMostPots];
static int g_count;
static uint8 g_list[kMostInRoom * kBytesPerPot + 2];

EMSCRIPTEN_KEEPALIVE
void WasmClearSeedPots(void) {
  g_count = 0;
}

EMSCRIPTEN_KEEPALIVE
int WasmAddSeedPot(int room, int pos, int secret) {
  if (g_count >= kMostPots || room < 0 || pos < 0 || pos >= 0x8000 || secret < 0 || secret > 0xff) return SeedRefusal_Tell(kSeedTable_Pots);
  g_pots[g_count++] = (SeedPot){(uint16)room, (uint16)pos, (uint8)secret};
  return 1;
}

const uint8 *GameHook_RoomSecrets(uint16 room, const uint8 *original) {
  int count = 0;
  if (!(enhanced_features4 & kSeedTables_Gate)) return original;
  for (int i = 0; i < g_count && count < kMostInRoom; i++) {
    if (g_pots[i].room != room) continue;
    WORD(g_list[count * kBytesPerPot]) = g_pots[i].pos;
    g_list[count++ * kBytesPerPot + 2] = g_pots[i].secret;
  }
  WORD(g_list[count * kBytesPerPot]) = kListEnd;
  return count == 0 ? original : g_list;
}
