/* @layer core-game-hooks @kind native */
// The digging game from the seed's list (kSeedTables_Gate). It takes the place of the odds of
// digging_game.c, which stay for a seed that has only those.
//
// A dig throws its result out of the hole as a sprite, as the vendored game does. A result the ground
// has a pickup for is that pickup. Every other one, and every item of the seed, is the sprite of the
// game's own main prize with the result written into it (a byte that sprite never uses), so a save
// state keeps it. It is drawn as what it is and handed over through the receive path.
#include "game_hooks_internal.h"
#include "src/sprite.h"
#include "src/sprite_main.h"
#include "digging_game.h"
#include "minigame_lists.h"
#include "minigame_play.h"

enum {
  kArea_Digging = 0x68,
  kFieldEnd = 0xb18,
  kSprites = 16,
  kSprite_MainPrize = 0xeb,
  kSprite_Bee = 0x79,
  kFlag_MainPrize = 0x40,
};

#define digs_made beamos_x_hi[1]
#define dug_result(k) sprite_subtype2[k]

static uint8 g_seconds;

EMSCRIPTEN_KEEPALIVE
void WasmSetDigSeconds(int seconds) {
  g_seconds = seconds >= 10 && seconds <= 99 ? (uint8)seconds : 0;
}

uint8 GameHook_DigSeconds(uint8 vendored) {
  return MinigameList_On(kMinigame_Digging) && g_seconds != 0 ? g_seconds : vendored;
}

bool GameHook_IsDugItem(int k) {
  return MinigameList_On(kMinigame_Digging) && !player_is_indoors && BYTE(overworld_screen_index) == kArea_Digging
    && sprite_type[k] == kSprite_MainPrize && dug_result(k) != 0;
}

// A pickup of the ground for a receive id, 0 when there is none.
static uint8 GroundPickup(int result) {
  static const uint8 kPickups[][2] = {
    {0x34, 0xd9}, {0x35, 0xda}, {0x36, 0xdb}, {0x27, 0xdc}, {0x42, 0xd8}, {0x45, 0xdf}, {0x44, 0xe2},
  };
  for (int i = 0; i < countof(kPickups); i++)
    if (kPickups[i][0] == result) return kPickups[i][1];
  return 0;
}

static uint16 ItemsLying(void) {
  uint16 lying = 0;
  for (int k = 0; k < kSprites; k++)
    if (sprite_state[k] != 0 && GameHook_IsDugItem(k) && Result_IsItem(dug_result(k)))
      lying |= 1 << (dug_result(k) - kResult_Item);
  return lying;
}

// The throw of the vendored dig (DiggingGameGuy_AttemptPrizeSpawn).
static void ThrowOut(uint8 type, uint8 result) {
  SpriteSpawnInfo info;
  int j = Sprite_SpawnDynamically(4, type, &info);
  if (j < 0) return;
  bool right = link_direction_facing != 4;
  sprite_x_vel[j] = right ? 16 : -16;
  sprite_y_vel[j] = 0;
  sprite_z_vel[j] = 24;
  sprite_stunned[j] = 255;
  sprite_delay_aux4[j] = 48;
  Sprite_SetX(j, (link_x_coord + (right ? 19 : 0)) & ~0xf);
  Sprite_SetY(j, (link_y_coord + 22) & ~0xf);
  sprite_floor[j] = 0;
  if (type == kSprite_MainPrize) dug_result(j) = result;
  // Without this the sprite is a whole hive.
  if (type == kSprite_Bee) InitializeSpawnedBee(j);
  SpriteSfx_QueueSfx3WithPan(j, 0x30);
}

bool GameHook_DigByList(void) {
  if (!MinigameList_On(kMinigame_Digging)) return false;
  digs_made++;
  if (link_y_coord >= kFieldEnd) return true;
  int result = MinigameList_Next(kMinigame_Digging, ItemsLying());
  if (result == kResult_Nothing) return true;
  uint8 pickup = result == kResult_Bee ? kSprite_Bee : GroundPickup(result);
  ThrowOut(pickup != 0 ? pickup : kSprite_MainPrize, (uint8)result);
  return true;
}

bool GameHook_DrawDugItem(int k) {
  if (!GameHook_IsDugItem(k)) return false;
  int result = dug_result(k);
  int picture = Result_IsItem(result) ? MinigameItem_Picture(kMinigame_Digging, result - kResult_Item) : result;
  return GameHook_DrawSpriteAsGrant(k, picture, 0, 0);
}

bool GameHook_TakeDugItem(int k) {
  if (!GameHook_IsDugItem(k)) return false;
  int result = dug_result(k);
  sprite_state[k] = 0;
  if (Result_IsItem(result)) {
    int number = result - kResult_Item;
    if (number == 0) save_ow_event_info[kArea_Digging] |= kFlag_MainPrize;
    result = MinigameItem_Give(kMinigame_Digging, number);
  }
  item_receipt_method = 0;
  GameHook_NpcOverrideBypassOnce();
  Link_ReceiveItem((uint8)result, 0);
  return true;
}
