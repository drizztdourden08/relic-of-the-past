/* @layer core-game-hooks @kind native */
// What each place gives to the mods and takes from them (mod_hooks.h). An answer the game could not live
// with is brought into its range here, so no rule can break the code behind it.
#include "../game_hooks_internal.h"
#include "../num_util.h"
#include "mod_hooks.h"

enum { kPadBits = 0xfff,
       kMostHarm = 248,       // the numbers above are orders to the sprite code
       kFirstDrop = 0xd8,
       kLastDrop = 0xe3,
       kMostRupees = 999,
       kMostPace = 48,        // the fastest pace the tile collision holds on foot (walk_speed.c)
       kFirstSong = 1,
       kLastSong = 0x22,
       kFullMeter = 0x80,
       kItems = 76,           // the entries of the game's own tables of items
       kChestsInRoom = 8,
       kSellers = 2,
       kSpriteActive = 9 };

static struct {
  bool asked;
  uint16 price;
} g_priced[kSellers];

// Between |least| and |most|. The game's own value passes as it is.
static int Answer(uint32 hook, int value, int about, int least, int most) {
  int answer = Mods_Ask(hook, value, about);
  return answer == value ? value : clampi(answer, least, most);
}

int Mods_FrameStart(int inputs) {
  Mods_Open();
  if (Mods_Wants(kModHook_Price)) memset(g_priced, 0, sizeof(g_priced));
  return Mods_Wants(kModHook_Pad) ? Mods_Ask(kModHook_Pad, inputs, 0) & kPadBits : inputs;
}

void Mods_FrameEnd(void) {
  if (Mods_Wants(kModHook_Frame)) Mods_Ask(kModHook_Frame, 0, 0);
  Mods_Close();
}

// The game subtracts without a look at what is left, so no more than that can go.
static uint8 Loss(uint32 hook, uint8 dmg) {
  return (uint8)Answer(hook, dmg, 0, 0, link_health_current);
}

uint8 Mods_Hurt(uint8 dmg) {
  return dmg != 0 && Mods_Wants(kModHook_Hurt) ? Loss(kModHook_Hurt, dmg) : dmg;
}

uint8 Mods_Fall(uint8 dmg) {
  return Mods_Wants(kModHook_Fall) ? Loss(kModHook_Fall, dmg) : dmg;
}

uint8 Mods_Harm(int k, uint8 dmg) {
  if (dmg == 0 || dmg > kMostHarm || !Mods_Wants(kModHook_Harm)) return dmg;
  return (uint8)Answer(kModHook_Harm, dmg, sprite_type[k], 0, kMostHarm);
}

uint8 Mods_Drop(uint8 at, uint8 drop) {
  if (!Mods_Wants(kModHook_Drop)) return drop;
  return (uint8)Answer(kModHook_Drop, drop, at, kFirstDrop, kLastDrop);
}

// The game compares with the price and then takes it, so a seller keeps the first price of a frame.
uint16 Mods_Price(int seller, uint16 price) {
  if ((unsigned)seller >= kSellers || !Mods_Wants(kModHook_Price)) return price;
  if (!g_priced[seller].asked) {
    g_priced[seller].asked = true;
    g_priced[seller].price = (uint16)Answer(kModHook_Price, price, seller, 0, kMostRupees);
  }
  return g_priced[seller].price;
}

uint8 Mods_WalkSpeed(uint8 vel) {
  return Mods_Wants(kModHook_Walk) ? (uint8)Answer(kModHook_Walk, vel, 0, 0, kMostPace) : vel;
}

uint8 Mods_EntranceMusic(int entrance, uint8 song) {
  if (!Mods_Wants(kModHook_Music)) return song;
  return (uint8)Answer(kModHook_Music, song, entrance, kFirstSong, kLastSong);
}

uint8 Mods_MagicCost(uint8 item, uint8 cost) {
  return Mods_Wants(kModHook_Magic) ? (uint8)Answer(kModHook_Magic, cost, item, 0, kFullMeter) : cost;
}

// A chest that stays shut says so with the sign bit, and no mod opens it. An item the game has no entry
// for leaves the chest as it is.
uint8 Mods_ChestItem(uint16 room, int chest, uint8 item) {
  if (sign8(item) || !Mods_Wants(kModHook_Chest)) return item;
  int answer = Mods_Ask(kModHook_Chest, item, room * kChestsInRoom + chest);
  return answer >= 0 && answer < kItems ? (uint8)answer : item;
}

// Only a sprite in play. Its arrival, its fall and its end stay the game's own.
bool Mods_TakesSprite(int k) {
  return sprite_state[k] == kSpriteActive && Mods_WantsSprite(sprite_type[k]) && Mods_Ask(kModHook_Sprite, 0, sprite_type[k] << 8 | k) != 0;
}
