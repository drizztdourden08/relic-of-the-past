/* @layer core-game-hooks @kind native */
// Archery in a seed (kSeedTables_Gate). There is no luck in it: every item stands for a goal, so many
// hits in one round or so many in a row, and the player knows the goal.
//
// A goal is written into the save the moment it is reached, and the item is handed over when the round
// is over, so the player can shoot on. An item that was earned and not handed over (the player left the
// room) comes at the end of the next round. The hits of the round are counted in a byte of the host's
// sprite that the game never uses for him, so a save state keeps them.
#include "game_hooks_internal.h"
#include "src/sprite.h"
#include "save_bytes.h"
#include "seed_tables.h"
#include "archery_goals.h"
#include "minigame_lists.h"

enum {
  kHost = 0,
  kGoals = 5,
  kPays = 5,
  kArrowsShown = 5,
  kSprite_Target = 0x65,
  kTarget_Good = 1,
  kTarget_Bad = 2,
  kFirstTarget = 1,
  kVendoredTargets = 7,
  kRowWidth = 0xc0,
  kWholeSpeed = 100,
};

typedef struct {
  uint8 hits, in_a_row;
} ArcheryGoal;

static ArcheryGoal g_goals[kGoals];
static uint16 g_pays[kPays];
static bool g_armed, g_own_pay;
static uint8 g_arrows, g_good, g_bad;
static uint16 g_speed;

#define round_hits sprite_C[kHost]
#define hits_in_a_row g_ram[0xb88]
#define goals_reached g_ram[SRM_ARCHERY_GOALS_REACHED]

static bool ArcheryOn(void) {
  return (enhanced_features4 & kSeedTables_Gate) != 0 && g_armed;
}

EMSCRIPTEN_KEEPALIVE
void WasmClearArchery(void) {
  memset(g_goals, 0, sizeof(g_goals));
  g_armed = g_own_pay = false;
}

EMSCRIPTEN_KEEPALIVE
int WasmSetArchery(int arrows, int good, int bad, int speed) {
  if (arrows < 1 || arrows > 10 || good < 1 || good > 4 || bad < 0 || bad > 5 || speed < 50 || speed > 200) return 0;
  g_arrows = (uint8)arrows;
  g_good = (uint8)good;
  g_bad = (uint8)bad;
  g_speed = (uint16)speed;
  g_armed = true;
  return 1;
}

EMSCRIPTEN_KEEPALIVE
void WasmSetArcheryGoal(int number, int hits, int in_a_row) {
  if (number >= 0 && number < kGoals) g_goals[number] = (ArcheryGoal){(uint8)hits, (uint8)in_a_row};
}

EMSCRIPTEN_KEEPALIVE
void WasmSetArcheryPay(int step, int rupees) {
  if (step < 0 || step >= kPays || rupees < 0 || rupees > 999) return;
  g_pays[step] = (uint16)rupees;
  g_own_pay = true;
}

uint8 GameHook_ArcheryArrows(uint8 vendored) {
  if (!ArcheryOn()) return vendored;
  round_hits = 0;
  return g_arrows;
}

int GameHook_ArcheryArrowsShown(int left) {
  if (!ArcheryOn()) return left;
  int most = archery_game_arrows_left < kArrowsShown ? archery_game_arrows_left : kArrowsShown;
  return left < most ? left : most;
}

void GameHook_ArcheryHit(void) {
  if (!ArcheryOn()) return;
  round_hits++;
  for (int i = 0; i < kGoals; i++) {
    const ArcheryGoal *goal = &g_goals[i];
    bool enough = goal->hits != 0 && round_hits >= goal->hits;
    if (enough || (goal->in_a_row != 0 && hits_in_a_row >= goal->in_a_row)) goals_reached |= 1 << i;
  }
}

static uint16 PayOf(uint8 streak) {
  return g_pays[streak > kPays ? kPays - 1 : streak - 1];
}

uint16 GameHook_ArcheryPay(uint8 streak, uint8 vendored) {
  return ArcheryOn() && g_own_pay && streak != 0 ? PayOf(streak) : vendored;
}

bool GameHook_ArcheryDrawPay(int k) {
  static const uint8 kDigits[10] = {0x30, 0x31, 0x02, 0x03, 0x12, 0x13, 0x22, 0x23, 0x32, 0x33};
  static const int8 kDigitX[3] = {0, 8, 16};
  static const uint8 kRupeeChars[2] = {0x0b, 0x1b};
  if (!ArcheryOn() || !g_own_pay || sprite_B[k] == 0) return false;
  PrepOamCoordsRet info;
  if (Sprite_PrepOamCoordOrDoubleRet(k, &info)) return true;
  OamEnt *oam = GetOamCurPtr() + 1;
  for (int i = 0; i < 2; i++) SetOamPlain(oam++, info.x - 8, info.y - 24 + i * 8, kRupeeChars[i], 0x38, 0);
  char text[4];
  int length = snprintf(text, sizeof(text), "%d", PayOf(sprite_B[k]));
  for (int i = 0; i < length; i++) SetOamPlain(oam++, info.x + kDigitX[i], info.y - 20, kDigits[text[i] - '0'], 0x35, 0);
  Sprite_DrawDistress_custom(info.x, info.y, frame_counter);
  return true;
}

bool GameHook_ArcheryGives(void) {
  if (!ArcheryOn()) return false;
  for (int i = 0; i < kGoals; i++) {
    if (!(goals_reached >> i & 1) || MinigameItem_Given(kMinigame_Archery, i)) continue;
    if (MinigameItem_Picture(kMinigame_Archery, i) < 0) continue;
    uint8 grant = MinigameItem_Give(kMinigame_Archery, i);
    item_receipt_method = 0;
    GameHook_NpcOverrideBypassOnce();
    Link_ReceiveItem(grant, 0);
    return true;
  }
  return false;
}

static void PlaceTarget(int i, int kind, int x) {
  static const int8 kSpeed[2] = {-8, 12};
  static const uint8 kFlags4[2] = {0x1c, 0x15}, kRowY[2] = {0x4f, 0x5a};
  sprite_type[i] = kSprite_Target;
  sprite_state[i] = 9;
  SpritePrep_LoadProperties(i);
  Sprite_SetX(i, (link_x_coord & 0xff00) | x);
  Sprite_SetY(i, (link_y_coord & 0xff00) | kRowY[kind - 1]);
  sprite_A[i] = kind;
  sprite_graphics[i] = kind - 1;
  sprite_x_vel[i] = kSpeed[kind - 1] * g_speed / kWholeSpeed;
  sprite_flags4[i] = kFlags4[kind - 1];
  sprite_oam_flags[i] = 13;
  sprite_floor[i] = link_is_on_lower_level;
  sprite_subtype2[i] = GetRandomNumber();
}

void GameHook_ArcheryTargets(void) {
  if (!ArcheryOn()) return;
  int i = kFirstTarget;
  for (int n = 1; n <= g_good; n++) PlaceTarget(i++, kTarget_Good, kRowWidth * n / g_good);
  for (int n = 1; n <= g_bad; n++) PlaceTarget(i++, kTarget_Bad, kRowWidth * n / g_bad);
  for (; i <= kVendoredTargets; i++) sprite_state[i] = 0;
}
