/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "handheld/keep_both.h"
#include "save_bytes.h"

enum {
  kReceive_BlueBoomerang = 0x0c,
  kReceive_Shovel = 0x13,
  kReceive_Flute = 0x14,
  kReceive_RedBoomerang = 0x2a,
  kReceive_WokenFlute = 0x4a,
  kBoomerang_Blue = 1,
  kBoomerang_Red = 2,
  kFlute_Shovel = 1,
  kFlute_Asleep = 2,
  kFlute_Awake = 3,
  kSwordAway = 255,
  kFirstSilverBow = 3,
  kSilverStep = 2,
  kOwnedArrows = 3,
  kBow_Silver = 2,
  kSlots_Boomerangs = kShared_BlueBoomerang | kShared_RedBoomerang,
  kSlots_Flute = kShared_Shovel | kShared_Flute | kShared_FluteAwake,
};

#define srm_silver_owned (*(uint8 *)(g_ram + SRM_GEAR_OWNED + kOwnedArrows))
#define srm_shared_slots (*(uint8 *)(g_ram + SRM_SHARED_SLOTS))

static uint8 BoomerangsHeld(void) {
  if (link_item_boomerang == 0) return 0;
  uint8 live = link_item_boomerang == kBoomerang_Red ? kShared_RedBoomerang : kShared_BlueBoomerang;
  return live | (srm_shared_slots & kSlots_Boomerangs);
}

static uint8 FluteSlotHeld(void) {
  if (link_item_flute == 0) return 0;
  uint8 live = link_item_flute == kFlute_Shovel ? kShared_Shovel : kShared_Flute;
  if (link_item_flute == kFlute_Awake) live |= kShared_FluteAwake;
  return live | (srm_shared_slots & kSlots_Flute);
}

static uint8 PouchHeld(void) {
  uint8 powder = GameHook_PowderHeld() ? kShared_Powder : 0;
  return powder | (GameHook_MushroomHeld(link_item_mushroom == 1) ? kShared_Mushroom : 0);
}

static uint8 BowsHeld(void) {
  if (link_item_bow == 0) return 0;
  return link_item_bow >= kFirstSilverBow || srm_silver_owned != 0 ? kShared_BothBows : 0;
}

uint8 GameHook_SharedSlotsHeld(void) {
  return SharedSlots_WithKept(BoomerangsHeld() | FluteSlotHeld() | PouchHeld() | BowsHeld());
}

static uint8 BitOfReceipt(uint8 item) {
  switch (item) {
    case kReceive_BlueBoomerang: return kShared_BlueBoomerang;
    case kReceive_RedBoomerang: return kShared_RedBoomerang;
    case kReceive_Shovel: return kShared_Shovel;
    case kReceive_Flute: return kShared_Flute;
    case kReceive_WokenFlute: return kShared_Flute | kShared_FluteAwake;
    default: return 0;
  }
}

static bool IsTierReceipt(uint8 item) {
  bool blade = item <= 0x03 || item == 0x49;
  bool shield = item >= 0x04 && item <= 0x06;
  bool bow = item == 0x0b || item == 0x3a || item == 0x3b;
  return blade || shield || bow || item == 0x1b || item == 0x1c || item == 0x23;
}

uint8 GameHook_SlotReceiptValue(uint8 item, uint8 held, int arriving) {
  uint8 bit = BitOfReceipt(item);
  if (!GrantSeamOpen() && (bit == 0 || !SharedSlot_KeepsBoth(kHudItem_Flute))) return arriving;
  if (bit == 0 && !IsTierReceipt(item)) return arriving;
  if (bit != 0) srm_shared_slots = BoomerangsHeld() | FluteSlotHeld() | bit;
  return held > arriving && held != kSwordAway ? held : arriving;
}

static bool SetBoomerang(uint8 held, int value) {
  uint8 wanted = value == kBoomerang_Red ? kShared_RedBoomerang : kShared_BlueBoomerang;
  if ((held & wanted) == 0) return false;
  link_item_boomerang = value;
  return true;
}

static bool SetFlute(uint8 held, int value) {
  uint8 wanted = value == kFlute_Shovel ? kShared_Shovel : kShared_Flute;
  if ((held & wanted) == 0) return false;
  uint8 flute = held & kShared_FluteAwake ? kFlute_Awake : kFlute_Asleep;
  link_item_flute = value == kFlute_Shovel ? kFlute_Shovel : flute;
  return true;
}

static bool SetBow(uint8 held, int value) {
  if ((held & kShared_BothBows) == 0) return false;
  srm_silver_owned = 1;
  bool is_silver = link_item_bow >= kFirstSilverBow;
  if (is_silver == (value == kBow_Silver)) return true;
  link_item_bow += is_silver ? -kSilverStep : kSilverStep;
  return true;
}

bool GameHook_SetSharedSlot(int hud_item, int value) {
  if (!SharedSlot_KeepsBoth(hud_item)) return false;
  uint8 held = GameHook_SharedSlotsHeld();
  srm_shared_slots = held & (kSlots_Boomerangs | kSlots_Flute);
  switch (hud_item) {
    case kHudItem_Bow: return SetBow(held, value);
    case kHudItem_Boomerang: return SetBoomerang(held, value);
    case kHudItem_Mushroom: return GameHook_ShowInPouch(value);
    case kHudItem_Flute: return SetFlute(held, value);
    default: return false;
  }
}

void GameHook_SharedSlotSetExactly(uint8 hud_item) {
  if (!SharedSlot_KeepsBoth(hud_item)) return;
  switch (hud_item) {
    case kHudItem_Bow: srm_silver_owned = 0; break;
    case kHudItem_Boomerang: srm_shared_slots &= (uint8)~kSlots_Boomerangs; break;
    case kHudItem_Flute: srm_shared_slots &= (uint8)~kSlots_Flute; break;
    default: break;
  }
}

void GameHook_EquipFromSharedSlot(uint8 hud_item, bool split_cells) {
  if (!split_cells) return;
  if (hud_item == kHudItem_Shovel) GameHook_SetSharedSlot(kHudItem_Flute, kFlute_Shovel);
  if (hud_item == kHudItem_Flute) GameHook_SetSharedSlot(kHudItem_Flute, kFlute_Asleep);
}

EMSCRIPTEN_KEEPALIVE
int WasmHostSetSharedSlot(int hud_item, int value) {
  if (!HostMenuGate() || !GameHook_SetSharedSlot(hud_item, value)) return 0;
  Hud_UpdateEquippedItem();
  flag_update_hud_in_nmi++;
  return 1;
}
