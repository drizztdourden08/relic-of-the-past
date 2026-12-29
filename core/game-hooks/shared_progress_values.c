/* @layer core-game-hooks @kind native */
// The part of the progress the save does not keep as a plain value: two items in one byte, a gear tier with
// the ammunition mixed in, a refill still on its way to its counter. Read here as one number each, and written
// back the way the receipt of that item writes it, so the host's table can merge plain numbers.
#include "game_hooks_internal.h"
#include "gba_alttp.h"
#include "mushroom_held.h"
#include "num_util.h"
#include "shared_progress.h"
#include "shared_slots.h"

enum {
  kTiers = 6,  // sword, shield, gloves, mail, bow, ocarina: the families of progressive_grants.c
  kRungs = 3,
  kBottles = 4,
};

// The values, from kShared_ValuesAt on.
enum {
  kAt_Tiers = 0,
  kAt_Shovel = 6,
  kAt_Mushroom = 7,
  kAt_Powder = 8,
  kAt_Rungs = 9,        // how far the bombs, the arrows and the magic can go, 0 for none at all
  kAt_HeartPieces = 12,  // four to a container
  kAt_Bottles = 13,
  kAt_Riddle = 14,
  kAt_Bombs = 15,
  kAt_Arrows = 16,
  kAt_Rupees = 18,
  kAt_Contents = 20,
};

enum {
  kSwordAway = 255,
  kFamily_Sword = 0,
  kFamily_Bow = 4,
  kFamily_Ocarina = 5,
  kReceive_Powder = 0x0d,
  kReceive_Mushroom = 0x29,
  kSlot_Mushroom = 1,
  kSlot_Powder = 2,
  kFlute_Shovel = 1,
  kFullHeart = 8,
  kMaxHearts = 160,
  kEmptyBottle = 2,
};

static uint8 *const kTierBytes[kTiers] = {&link_sword_type, &link_shield_type, &link_item_gloves,
                                          &link_armor, &link_item_bow, &link_item_flute};

static int HeartPieces(void) { return (link_health_capacity / kFullHeart) * 4 + (link_heart_pieces & 3); }

static int Bottles(void) {
  int held = 0;
  for (int i = 0; i < kBottles; i++) held += link_bottle_info[i] != 0;
  return held;
}

static int Rupees(void) {
  int most = GameHook_WalletMax(enhanced_features0 & kFeatures0_CarryMoreRupees ? 9999 : 999);
  return link_rupees_goal > most ? most : link_rupees_goal;
}

static uint8 WithRefill(int kind, int held, int refill, uint8 level) {
  int most = GameHook_CapacityMax(kind, level);
  return (uint8)(held + refill > most ? IntMax(held, most) : held + refill);
}

void SharedValues_Read(uint8 *out) {
  uint8 held = GameHook_SharedSlotsHeld();
  for (int i = 0; i < kTiers; i++) out[kAt_Tiers + i] = (uint8)GameHook_ProgressiveTierHeld(i);
  if (link_sword_type == kSwordAway) out[kAt_Tiers] = kSwordAway;
  out[kAt_Shovel] = (held & kShared_Shovel) != 0;
  out[kAt_Mushroom] = (held & kShared_Mushroom) != 0;
  out[kAt_Powder] = (held & kShared_Powder) != 0;
  for (int i = 0; i < kRungs; i++) out[kAt_Rungs + i] = (uint8)GameHook_CapacityRungOf(i);
  out[kAt_HeartPieces] = (uint8)HeartPieces();
  out[kAt_Bottles] = (uint8)Bottles();
  out[kAt_Riddle] = (uint8)GbaAlttp_PalaceFileField(kGbaPalaceFieldRiddle);
  out[kAt_Bombs] = WithRefill(0, link_item_bombs, link_bomb_filler, link_bomb_upgrades);
  out[kAt_Arrows] = WithRefill(1, link_num_arrows, link_arrow_filler, link_arrow_upgrades);
  PutU16(out, kAt_Rupees, (uint16)Rupees());
  memcpy(out + kAt_Contents, link_bottle_info, kBottles);
}

static void SetTier(int family, uint8 tier) {
  uint8 *byte = kTierBytes[family];
  if (family == kFamily_Sword && *byte == kSwordAway) return;
  if (family == kFamily_Bow) tier *= 2;
  if (family == kFamily_Ocarina) tier += kFlute_Shovel;
  *byte = tier;
  SharedProgress_AfterWrite(byte);
}

static void SetPouch(int slot, uint8 receipt) {
  GameHook_MushroomSlotReceipt(receipt);
  if (slot == kSlot_Powder || link_item_mushroom == 0) link_item_mushroom = (uint8)slot;
}

static void SetMushroom(bool held) {
  if (held) return SetPouch(kSlot_Mushroom, kReceive_Mushroom);
  if (!GameHook_MushroomHeld(link_item_mushroom == kSlot_Mushroom)) return;
  link_item_mushroom = GameHook_MushroomSlotAfterWitch();
  SharedProgress_AfterWrite(&link_item_mushroom);
}

static void SetHeartPieces(int pieces) {
  if (pieces < 0) return;
  link_heart_pieces = pieces & 3;
  link_health_capacity = (uint8)clampi((pieces >> 2) * kFullHeart, 0, kMaxHearts);
  if (link_health_current > link_health_capacity) link_health_current = link_health_capacity;
}

static void AddBottles(int count) {
  for (int i = 0; i < kBottles && count > 0; i++) {
    if (link_bottle_info[i]) continue;
    link_bottle_info[i] = kEmptyBottle;
    if (!link_item_bottle_index) link_item_bottle_index = (uint8)(i + 1);
    count--;
  }
}

static void SetContents(int slot, uint8 contents) {
  if (contents && link_bottle_info[slot]) link_bottle_info[slot] = contents;
}

static void AddStep(int8 change, int at) {
  switch (at) {
    case kAt_HeartPieces: SetHeartPieces(HeartPieces() + change); break;
    case kAt_Bottles: AddBottles(change); break;
    case kAt_Bombs:
      link_item_bombs = (uint8)clampi(link_item_bombs + change, 0, GameHook_CapacityMax(0, link_bomb_upgrades));
      break;
    case kAt_Arrows:
      link_num_arrows = (uint8)clampi(link_num_arrows + change, 0, GameHook_CapacityMax(1, link_arrow_upgrades));
      break;
    case kAt_Rupees: link_rupees_goal = (uint16)IntMax(Rupees() + change, 0); break;
    default: break;
  }
}

void SharedValues_Write(uint8 kind, uint8 value, int at) {
  at -= kShared_ValuesAt;
  if (kind == kSharedStep_Add) return AddStep((int8)value, at);
  if (kind != kSharedStep_Set) return;
  if (at < kTiers) return SetTier(at, value);
  if (at >= kAt_Rungs && at < kAt_Rungs + kRungs) return (void)GameHook_CapacitySetRung(at - kAt_Rungs, value);
  if (at >= kAt_Contents && at < kAt_Contents + kBottles) return SetContents(at - kAt_Contents, value);
  if (at == kAt_Mushroom) SetMushroom(value != 0);
  if (at == kAt_Powder && value) SetPouch(kSlot_Powder, kReceive_Powder);
  if (at == kAt_Shovel && value && link_item_flute == 0) link_item_flute = kFlute_Shovel;
  if (at == kAt_Riddle) GbaAlttp_SetPalaceFileField(kGbaPalaceFieldRiddle, value);
}
