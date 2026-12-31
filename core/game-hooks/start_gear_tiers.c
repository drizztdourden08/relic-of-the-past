/* @layer core-game-hooks @kind native */
// The start items that share a place or climb (start_items.c): swords, shields, gloves, mail and bows
// with their levels, the pairs of one menu slot, bottles, hearts and the capacity upgrades.
//
// A level is only ever raised, so the order of the list does not matter. The bytes are the ones the
// item's own receipt writes, and the pictures and colours follow the way they do for the cheats.
#include "game_hooks_internal.h"
#include "capacity_tiers.h"
#include "cheat_inventory.h"
#include "mushroom_held.h"
#include "shared_slots.h"
#include "start_items.h"

enum {
  kStart_Mushroom = 0x29,
  kStart_Powder = 0x0d,
  kPouch_Mushroom = 1,
  kPouch_Powder = 2,
  kSwordAtSmiths = 255,
  kUpgrade_First = 0x50,
  kUpgrade_FirstArrows = 0x58,
  kUpgrade_FirstMagic = 0x60,
  kUpgrade_Last = 0x61,
  kFamily_Wallet = 3,
  kFullHeart = 8,
  kMostHealth = 0xa0,
  kBottleCount = 4,
  kEmptyBottle = 2,
};

typedef struct StartTier {
  uint8 item;
  uint8 slot;   // cheat_inventory.h
  uint8 value;
} StartTier;

static const StartTier kStartTiers[] = {
  {0x49, kCheatSlot_Sword, 1},
  {0x01, kCheatSlot_Sword, 2},
  {0x02, kCheatSlot_Sword, 3},
  {0x03, kCheatSlot_Sword, 4},
  {0x04, kCheatSlot_Shield, 1},
  {0x05, kCheatSlot_Shield, 2},
  {0x06, kCheatSlot_Shield, 3},
  {0x1b, kCheatSlot_Gloves, 1},
  {0x1c, kCheatSlot_Gloves, 2},
  {0x22, kCheatSlot_Armor, 1},
  {0x23, kCheatSlot_Armor, 2},
  {0x0b, 0, 1},
  {0x3b, 0, 3},
  {0x0c, 1, 1},
  {0x2a, 1, 2},
  {0x13, 12, 1},
  {0x14, 12, 2},
  {0x4a, 12, 3},
};

// In the order of their contents, an empty one first.
static const uint8 kStartBottles[] = {0x16, 0x2b, 0x2c, 0x2d, 0x3d, 0x3c, 0x48};
static const uint8 kStartHearts[] = {0x26, 0x3e, 0x3f};

static int IndexOf(const uint8 *list, int count, uint8 item) {
  for (int i = 0; i < count; i++)
    if (list[i] == item) return i;
  return -1;
}

static const StartTier *FindTier(uint8 item) {
  for (int i = 0; i < (int)countof(kStartTiers); i++)
    if (kStartTiers[i].item == item) return &kStartTiers[i];
  return NULL;
}

static bool IsPouch(uint8 item) {
  return item == kStart_Mushroom || item == kStart_Powder;
}

static bool IsUpgrade(uint8 item) {
  return item >= kUpgrade_First && item <= kUpgrade_Last;
}

bool StartTiers_Holds(uint8 item) {
  return GameHook_IsProgressiveVirtualId(item) || GameHook_IsProgressiveCapacityId(item) || IsUpgrade(item) || IsPouch(item) || FindTier(item) != NULL || IndexOf(kStartBottles, countof(kStartBottles), item) >= 0 || IndexOf(kStartHearts, countof(kStartHearts), item) >= 0;
}

static void GiveTier(const StartTier *tier) {
  uint8 *byte = CheatInventory_Slot(tier->slot);
  uint8 value = GameHook_SlotReceiptValue(tier->item, *byte, tier->value);
  if (*byte == kSwordAtSmiths || value <= *byte) return;
  *byte = value;
  CheatInventory_AfterSlotWrite(tier->slot, value);
}

static void GivePouch(uint8 item) {
  GameHook_MushroomSlotReceipt(item);
  if (item == kStart_Powder) link_item_mushroom = kPouch_Powder;
  else if (link_item_mushroom == 0) link_item_mushroom = kPouch_Mushroom;
}

static void GiveBottle(int contents) {
  for (int i = 0; i < kBottleCount; i++) {
    if (link_bottle_info[i] >= kEmptyBottle) continue;
    link_bottle_info[i] = (uint8)(kEmptyBottle + contents);
    if (link_item_bottle_index == 0) link_item_bottle_index = (uint8)(i + 1);
    return;
  }
}

static void GiveHeart(void) {
  if (link_health_capacity >= kMostHealth) return;
  link_health_capacity += kFullHeart;
  link_health_current += kFullHeart;
}

// The wallet has a ladder of its own, so the climb of the stepped families never moves it.
static void Climb(int family, int rungs) {
  if (family == kFamily_Wallet) {
    GameHook_WalletLadderClimb(rungs);
    return;
  }
  while (rungs-- > 0 && GameHook_CapacityClimb(family)) {}
}

static void GiveUpgrade(uint8 item) {
  int family = item >= kUpgrade_FirstMagic ? 2 : item >= kUpgrade_FirstArrows ? 1
                                                                              : 0;
  Climb(family, (item & 7) + 1);
}

bool StartTiers_Give(uint8 item) {
  if (GameHook_IsProgressiveCapacityId(item)) {
    Climb(GameHook_ProgressiveCapacityFamilyOf(item), GameHook_ProgressiveCapacityRungs(item));
    return true;
  }
  if (IsUpgrade(item)) {
    GiveUpgrade(item);
    return true;
  }
  if (IsPouch(item)) {
    GivePouch(item);
    return true;
  }
  int bottle = IndexOf(kStartBottles, countof(kStartBottles), item);
  if (bottle >= 0) {
    GiveBottle(bottle);
    return true;
  }
  if (IndexOf(kStartHearts, countof(kStartHearts), item) >= 0) {
    GiveHeart();
    return true;
  }
  const StartTier *tier = FindTier(GameHook_ProgressivePresentationOf(item));
  if (tier != NULL) GiveTier(tier);
  return tier != NULL || GameHook_IsProgressiveVirtualId(item);
}
