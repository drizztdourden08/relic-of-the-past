/* @layer core-game-hooks @kind native */
// Thieves of a seed: whether they can be beaten, their health, and what one of them knocks out of Link.
//
// In the game nothing hurts a thief, and each run-in throws six single things out of the pockets. A
// seed says how many Rupees, bombs and arrows go at once. They fall as the largest pieces the game has,
// so they can be picked up again before the thief does it.
#include "game_hooks_internal.h"
#include "src/sprite.h"
#include "minigames/seed_tables.h"
#include "thieves.h"

enum { kThief = 0xc4,
       kFamilies = 3,
       kSizes = 3,
       kMostPieces = 6,
       kLastPieceSlot = 7,
       kPowderBlow = 10,
       kSwordClass = 1,
       kRupeePack = 2,
       kMostHealth = 64 };

typedef struct Piece {
  uint8 type;
  uint8 worth;
} Piece;

static const Piece kPieces[kFamilies][kSizes] = {
  {{0xdb, 20}, {0xda, 5}, {0xd9, 1}},
  {{0xde, 8}, {0xdd, 4}, {0xdc, 1}},
  {{0xe2, 10}, {0xe1, 5}, {0xe1, 1}},
};

static uint8 g_health;           // 0: cannot be beaten
static uint8 g_takes[kFamilies];  // Rupees, bombs, arrows
static bool g_own_takes;

EMSCRIPTEN_KEEPALIVE
void WasmSetThieves(int health) {
  g_health = (uint8)clampi(health, 0, kMostHealth);
}

// Less than 0 Rupees leaves the game's own six pieces in force.
EMSCRIPTEN_KEEPALIVE
void WasmSetThiefTakes(int rupees, int bombs, int arrows) {
  g_own_takes = rupees >= 0;
  g_takes[0] = (uint8)clampi(rupees, 0, 255);
  g_takes[1] = (uint8)clampi(bombs, 0, 255);
  g_takes[2] = (uint8)clampi(arrows, 0, 255);
}

static bool Armed(void) {
  return (enhanced_features4 & kSeedTables_Gate) != 0;
}

void GameHook_PrepareThief(int k) {
  if (sprite_type[k] != kThief || g_health == 0 || !Armed()) return;
  sprite_health[k] = g_health;
  sprite_flags5[k] = (sprite_flags5[k] & 0xf0) | kRupeePack;
}

uint8 GameHook_ThiefBlowClass(int k, uint8 vendored) {
  bool beatable = sprite_type[k] == kThief && g_health != 0 && Armed();
  return beatable && damage_type_determiner != kPowderBlow ? kSwordClass : vendored;
}

static int Held(int family) {
  if (family == 0) return link_rupees_goal;
  return family == 1 ? link_item_bombs : GameHook_StealableArrows();
}

static void Lose(int family, int count) {
  if (family == 0) link_rupees_goal -= count;
  else if (family == 1) link_item_bombs -= count;
  else link_num_arrows -= count;
}

static const Piece *LargestPiece(int family, int left) {
  for (int size = 0; size < kSizes; size++)
    if (kPieces[family][size].worth <= left) return &kPieces[family][size];
  return NULL;
}

static bool Throw(int k, int nth, const Piece *piece) {
  static const int8 kXvel[kMostPieces] = {0, 24, 24, 0, -24, -24};
  static const int8 kYvel[kMostPieces] = {-32, -16, 16, 32, 16, -16};
  SpriteSpawnInfo info;
  int j = Sprite_SpawnDynamicallyEx(k, piece->type, &info, kLastPieceSlot);
  if (j < 0) return false;
  Sprite_SetX(j, link_x_coord);
  Sprite_SetY(j, link_y_coord);
  sprite_z_vel[j] = 0x18;
  sprite_x_vel[j] = kXvel[nth];
  sprite_y_vel[j] = kYvel[nth];
  sprite_delay_aux4[j] = 32;
  sprite_head_dir[j] = piece->worth == 1;  // a single one is drawn without its number
  sprite_stunned[j] = 255;
  return true;
}

bool GameHook_ThiefTakes(int k) {
  int left[kFamilies], family = 0;
  if (!g_own_takes || !Armed()) return false;
  for (int i = 0; i < kFamilies; i++) left[i] = g_takes[i] < Held(i) ? g_takes[i] : Held(i);
  for (int nth = 0; nth < kMostPieces; nth++, family++) {
    int tries = 0;
    while (left[family % kFamilies] == 0 && tries++ < kFamilies) family++;
    if (tries > kFamilies) break;
    const Piece *piece = LargestPiece(family % kFamilies, left[family % kFamilies]);
    if (piece == NULL || !Throw(k, nth, piece)) break;
    Lose(family % kFamilies, piece->worth);
    left[family % kFamilies] -= piece->worth;
  }
  return true;
}

bool GameHook_ThiefWants(int j, bool vendored) {
  if (vendored || !g_own_takes || !Armed()) return vendored;
  for (int i = 0; i < kFamilies * kSizes; i++)
    if (kPieces[i / kSizes][i % kSizes].type == sprite_type[j]) return true;
  return false;
}
