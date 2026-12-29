/* @layer core-game-hooks @kind native */
// The three chest games: the village of the dark world, Kakariko and the Lost Woods (kSeedTables_Gate).
#include "game_hooks_internal.h"
#include "src/sprite.h"
#include "src/sprite_main.h"
#include "minigame_lists.h"
#include "minigame_play.h"

enum {
  kRoom_Chest = 0x106,
  kRoom_Kakariko = 0x118,
  kRoom_LostWoods = 0x100,
  kRoomFlag_MainPrize = 0x4000,
  kSprite_Bee = 0x79,
  kChests = 3,
};

static uint8 g_chests[kChests];

EMSCRIPTEN_KEEPALIVE
void WasmSetMinigameChests(int game, int chests) {
  if (game >= 0 && game < kChests) g_chests[game] = chests > 0 && chests <= 16 ? (uint8)chests : 0;
}

static int GameHere(void) {
  switch (dungeon_room_index) {
    case kRoom_Chest: return kMinigame_Chest;
    case kRoom_Kakariko: return kMinigame_Kakariko;
    case kRoom_LostWoods: return kMinigame_LostWoods;
    default: return -1;
  }
}

uint8 GameHook_MinigameChests(int game, uint8 vendored) {
  return MinigameList_On(game) && g_chests[game] != 0 ? g_chests[game] : vendored;
}

static void ReleaseBee(void) {
  SpriteSpawnInfo info;
  int j = Sprite_SpawnDynamically(0, kSprite_Bee, &info);
  if (j < 0) return;
  Sprite_SetX(j, link_x_coord);
  Sprite_SetY(j, link_y_coord - 16);
  sprite_floor[j] = link_is_on_lower_level;
  // Without this the sprite is a whole hive.
  InitializeSpawnedBee(j);
}

int GameHook_MinigameChest(void) {
  int game = GameHere();
  if (game < 0 || !MinigameList_On(game)) return -1;
  int result = MinigameList_Next(game, 0);
  if (result == kResult_Bee) ReleaseBee();
  if (!Result_IsItem(result)) return result == kResult_Bee ? kResult_Nothing : result;
  int number = result - kResult_Item;
  // The first item of the village is the game's own prize, and its flag is what the trackers read.
  if (game == kMinigame_Chest && number == 0) dung_savegame_state_bits |= kRoomFlag_MainPrize;
  return MinigameItem_Give(game, number);
}
