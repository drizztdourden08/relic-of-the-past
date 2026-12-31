/* @layer core-game-hooks @kind native */
// What each place gives to the mods and takes from them (mod_hooks.h). An answer the game could not live
// with is brought into its range here, so no rule can break the code behind it.
#include "../game_hooks_internal.h"
#include "../num_util.h"
#include "../seller_prices.h"
#include "../session_marks.h"
#include "../sound_hooks.h"
#include "missing_room.h"
#include "mod_enter.h"
#include "mod_hooks.h"
#include "mod_tables.h"

enum { kPadBits = 0xfff,
       kMostHarm = 248,       // the numbers above are orders to the sprite code
       kFirstDrop = 0xd8,
       kLastDrop = 0xe3,
       kMostRupees = 999,
       kMostPace = 48,        // the fastest pace the tile collision holds on foot (walk_speed.c)
       kFirstSong = 1,
       kLastSong = 0x1f,
       kSoundBits = 0x3f,
       kLastSound = 0x3f,
       kLastBed = 0x18,
       kFullMeter = 0x80,
       kItems = 76,           // the entries of the game's own tables of items
       kChestsInRoom = 8,
       kSellers = 2,
       kFileBytes = 0x500,
       kSpriteActive = 9,
       kSpriteSlots = 16,
       kMerchantType = 0x75,
       kMerchantGives = 2 };

// The price a seller named, with one bit per seller: asked in this frame, and not paid yet.
static uint16 g_price[kSellers];
static uint8 g_asked_now, g_agreed;

// The sellers who named their price in a line, one bit each.
static SESSION_MARK uint8 g_named = 0;

// Between |least| and |most|. The game's own value passes as it is.
static int Answer(uint32 hook, int value, int about, int least, int most) {
  int answer = Mods_Ask(hook, value, about);
  return answer == value ? value : clampi(answer, least, most);
}

int Mods_FrameStart(int inputs) {
  Mods_TakeTables();
  MissingRoom_FrameStart();
  Mods_LeaveFrameStart();
  Mods_Open();
  g_asked_now = 0;
  return Mods_Wants(kModHook_Pad) ? Mods_Ask(kModHook_Pad, inputs, 0) & kPadBits : inputs;
}

void Mods_FrameEnd(void) {
  if (Mods_Wants(kModHook_Frame)) {
    Mods_Ask(kModHook_Frame, 0, 0);
    Mods_RunMoves();
  }
  Mods_Close();
}

void Mods_FileSaved(int sram_offset) {
  if (Mods_Wants(kModHook_Saved)) Mods_Ask(kModHook_Saved, 0, sram_offset / kFileBytes);
}

void Mods_FileOpened(int sram_offset) {
  if (Mods_Wants(kModHook_Opened)) Mods_Ask(kModHook_Opened, 0, sram_offset / kFileBytes);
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

// The bottle merchant compares when the player says yes and takes the rupees after his line.
static bool TakesThePay(int seller) {
  if (seller != kSeller_BottleMerchant) return false;
  for (int k = 0; k < kSpriteSlots; k++)
    if (sprite_state[k] == kSpriteActive && sprite_type[k] == kMerchantType && sprite_ai_state[k] == kMerchantGives) return true;
  return false;
}

// The game compares with the price and then takes it without another look, so the seller stays with the
// price he named, also when the mod is gone by then, and never takes more than the player has.
uint16 Mods_Price(int seller, uint16 price) {
  if ((unsigned)seller >= kSellers) return price;
  uint8 bit = (uint8)(1 << seller);
  if (TakesThePay(seller)) {
    if (g_agreed & bit) price = g_price[seller];
    g_agreed &= ~bit;
    return price < link_rupees_goal ? price : link_rupees_goal;
  }
  if (!Mods_Wants(kModHook_Price)) {
    g_agreed &= ~bit;
    g_named &= ~bit;
    return price;
  }
  if (!((g_asked_now | g_named) & bit)) g_price[seller] = (uint16)Answer(kModHook_Price, price, seller, 0, kMostRupees);
  g_asked_now |= bit;
  g_agreed |= bit;
  return g_price[seller];
}

uint16 Mods_NamePrice(int seller, uint16 price) {
  uint8 bit = (uint8)(1 << seller);
  g_named &= ~bit;
  g_asked_now &= ~bit;
  uint16 named = Mods_Price(seller, price);
  g_named |= bit;
  return named;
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

// The song the chip begins with. The songs above belong to the credits and their own bank.
uint8 Mods_Song(uint8 song) {
  return Mods_WantsAtChip(kModHook_Song) ? (uint8)Answer(kModHook_Song, song, 0, kFirstSong, kLastSong) : song;
}

// The two upper bits say from which side a sound comes and stay as they are. 0 is silence, and a number
// the chip has no sound for leaves the game's own.
uint8 Mods_Sound(int channel, uint8 raw) {
  if (raw == 0 || !Mods_WantsAtChip(kModHook_Sound)) return raw;
  int answer = Mods_Ask(kModHook_Sound, raw & kSoundBits, channel);
  if (answer == 0) return 0;
  bool known = answer > 0 && (channel == kSoundChannel_Ambient ? answer <= kLastBed : answer <= kLastSound);
  return known ? (uint8)((raw & ~kSoundBits) | answer) : raw;
}

int Mods_GoodPrice(int good, int price) {
  return Mods_Wants(kModHook_Shop) ? Answer(kModHook_Shop, price, good, 0, kMostRupees) : price;
}

int Mods_ShopPrice(int k, int price) {
  return Mods_GoodPrice(sprite_type[k] << 8 | sprite_subtype2[k], price);
}

int Mods_Talk(int person, int line) {
  return Mods_Wants(kModHook_Talk) ? Mods_Ask(kModHook_Talk, line, person) : line;
}

void Mods_Found(int item) {
  if (Mods_Wants(kModHook_Found)) Mods_Ask(kModHook_Found, kModItem_First + item, 0);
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
