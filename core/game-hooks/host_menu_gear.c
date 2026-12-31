/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "handheld/keep_both.h"
#include "save_bytes.h"
#include "src/load_gfx.h"

// ─── Host-owned gear tiers ───
// The host pause menu lets the player set the sword, shield and mail tier directly. Writing the field
// alone would be half the change: the tier is both a gameplay number (damage dealt, damage taken) and
// a palette. The player's own colors come from the gear palettes, and the gloves color is refreshed
// separately on top of them. Doing all three here is what makes a tier change repaint the character
// and change the numbers in the same breath, instead of leaving the sprite a frame behind.
//
// The fourth kind is not a tier at all. See SetArrowType.

enum {
  kGearKind_Sword = 0,
  kGearKind_Shield = 1,
  kGearKind_Mail = 2,
  kGearKind_Arrows = 3,
  kGearKind_Gloves = 4,
  kGearKind_Boomerang = 5,
  kGearKind_Count = 6,
};

_Static_assert(SRM_GEAR_OWNED_COUNT == kGearKind_Count, "one owned byte per gear kind");

enum {
  kMaxSwordTier = 4,   // 0 = none, 1-4 the four blades
  kMaxShieldTier = 3,  // 0 = none, 1-3
  kMaxMailTier = 2,    // 0-2, the three outfits
  kMaxArrowType = 1,   // 0 = plain, 1 = silver. A TYPE, not a rank
  kMaxGlovesTier = 2,  // 0 = none, 1-2
  kMaxBoomerang = 2,   // 0 = none, 1 = blue, 2 = red
};

static bool SwordIsAway(void) {
  return link_sword_type > kMaxSwordTier;
}

// Gloves and the boomerang are swapped, never taken off: with none held there is nothing to
// swap, and tier 0 would take the item away. Returns false when the write was declined.
static bool SwapHeld(uint8 *held, int tier, int max) {
  if (*held == 0)
    return false;
  *held = (uint8)clampi(tier, 1, max);
  return true;
}

// In a seed, or with both items of a slot kept, the two boomerangs are items of their own (shared_slots.c): only one the player found
// can be taken in hand.
static bool SwapBoomerang(int tier) {
  if (SharedSlot_KeepsBoth(kHudItem_Boomerang))
    return GameHook_SetSharedSlot(kHudItem_Boomerang, clampi(tier, 1, kMaxBoomerang));
  return SwapHeld(&link_item_boomerang, tier, kMaxBoomerang);
}

static uint8 BestBoomerang(void) {
  if (SharedSlot_KeepsBoth(kHudItem_Boomerang) && (GameHook_SharedSlotsHeld() & kShared_RedBoomerang) != 0)
    return kMaxBoomerang;
  return link_item_boomerang <= kMaxBoomerang ? link_item_boomerang : 0;
}

// The launcher register encodes TWO facts in one byte, which is why it cannot be written the way the
// three tier fields are:
//
//   1 = plain, empty      2 = plain, carrying
//   3 = silver, empty     4 = silver, carrying
//
// The type is therefore the step of two and "is anything on hand" is the remaining half, and a write
// derived from the type alone would silently empty a full quiver or hand over a free supply. So the
// carrying half is read back out of the LIVE value and put straight back, and only the type moves:
// 1<->3 and 2<->4, never 2->3.
//
// Zero is a third state, "nothing to fire with at all", and this menu never leaves it: the row is
// about which ammunition is nocked, not about owning the launcher, so a press with nothing held is
// refused instead of granting one. Returns false when the write was declined.
static bool SetArrowType(int type) {
  uint8 live = link_item_bow;
  if (live == 0)
    return false;
  uint8 carrying = (uint8)(live == 2 || live == 4);
  link_item_bow = (uint8)(1 + clampi(type, 0, kMaxArrowType) * 2 + carrying);
  return true;
}

// ─── What the file owns, as opposed to what is worn ───
// The best tier ever held lives in the hook save bytes (save_bytes.h SRM_GEAR_OWNED), so it goes
// wherever the gear itself goes: a new file starts at zero, a save state brings back the mark of its
// own moment, and every file of a profile has its own. Nothing here decides that a new game began.
//
// A field above its kind's top tier is not a tier (the smiths write 255 over the sword level they
// keep), and a launcher register of 0 has no arrow type. Both read as nothing.
static uint8 WornGear(int kind) {
  switch (kind) {
    case kGearKind_Sword: return link_sword_type <= kMaxSwordTier ? link_sword_type : 0;
    case kGearKind_Shield: return link_shield_type <= kMaxShieldTier ? link_shield_type : 0;
    case kGearKind_Mail: return link_armor <= kMaxMailTier ? link_armor : 0;
    case kGearKind_Arrows: return link_item_bow == 3 || link_item_bow == 4 ? 1 : 0;
    case kGearKind_Gloves: return link_item_gloves <= kMaxGlovesTier ? link_item_gloves : 0;
    case kGearKind_Boomerang: return BestBoomerang();
    default: return 0;
  }
}

void HostMenu_RecordOwnedGear(void) {
  if (!HostMenu_Holding())
    return;
  uint8 *owned = g_ram + SRM_GEAR_OWNED;
  for (int kind = 0; kind < kGearKind_Count; kind++) {
    uint8 worn = WornGear(kind);
    if (worn > owned[kind])
      owned[kind] = worn;
  }
}

// GATE: HostMenu. The best tier of |kind| this file has held, counting what is worn right now. 0 when
// the gate is shut or the kind is unknown.
EMSCRIPTEN_KEEPALIVE
int WasmHostGearOwned(int kind) {
  if (!HostMenuGate() || (unsigned)kind >= kGearKind_Count)
    return 0;
  if (kind == kGearKind_Sword && SwordIsAway())
    return 0;
  uint8 worn = WornGear(kind);
  uint8 owned = g_ram[SRM_GEAR_OWNED + kind];
  return worn > owned ? worn : owned;
}

// GATE: HostMenu. |kind| is one of kGearKind_*, |tier| is clamped into that kind's range instead
// of refused, so a renderer built against a longer tier list cannot write a value the palette
// tables have no row for.
EMSCRIPTEN_KEEPALIVE
void WasmHostSetGear(int kind, int tier) {
  if (!HostMenuGate())
    return;
  // Before the write: the tier about to come off may have been picked up on this very frame.
  HostMenu_RecordOwnedGear();
  switch (kind) {
    case kGearKind_Sword:
      if (SwordIsAway())
        return;
      link_sword_type = (uint8)clampi(tier, 0, kMaxSwordTier);
      break;
    case kGearKind_Shield:
      link_shield_type = (uint8)clampi(tier, 0, kMaxShieldTier);
      break;
    case kGearKind_Mail:
      link_armor = (uint8)clampi(tier, 0, kMaxMailTier);
      break;
    case kGearKind_Arrows:
      // Nothing held: no write, and no repaint either, because the tail below would cost an NMI update for a
      // frame in which nothing changed.
      if (!SetArrowType(tier))
        return;
      break;
    case kGearKind_Gloves:
      if (!SwapHeld(&link_item_gloves, tier, kMaxGlovesTier))
        return;
      break;
    case kGearKind_Boomerang:
      if (!SwapBoomerang(tier))
        return;
      break;
    default:
      return;
  }
  // Reloading the gear palettes with unchanged arguments is what an arrow write wants too: it is a
  // no-op for the colors and keeps one exit path, while the HUD flag below is the half that matters
  // there, because the equipped-item readout draws a different sprite for each half of the pair above.
  LoadGearPalettes(link_sword_type, link_shield_type, link_armor);
  Palette_UpdateGlovesColor();
  flag_update_hud_in_nmi++;
}
