/* @layer core-game-hooks @kind native */
// How a trap looks. The host fills a list of looks: a native item a player would like, or the skull. Which
// one a trap wears comes from its kind and the place, so it does not change while Link looks at it and the
// same kind wears something else elsewhere.
//
// A native look draws through the ordinary receipt of that item in the world. Over Link's head the receipt
// is the magic refill (seed_traps.c), so the item's tiles, row and size are put over it as long as it is up.
#include "game_hooks_internal.h"
#include "decode_slot.h"
#include "src/load_gfx.h"
#include "src/sprite.h"
#include "traps/seed_traps.h"

enum { kLooks = 8,
       kSkullLook = 0xff,
       kNativeIds = 76,
       kSkullRow = 4,
       kAnimatedRow = 5,
       kWideSize = 2,
       kNarrowDx = 4,
       kNarrowDy = 2,
       kHoldUpReceipt = 0x22,
       kAncillas = 10 };

static uint8 g_looks[kLooks] = {kSkullLook, kSkullLook, kSkullLook, kSkullLook, kSkullLook, kSkullLook, kSkullLook, kSkullLook};
static bool g_bound;
static uint8 g_held_row;
static uint8 g_held_shape;
static uint8 g_held_art[kTrapPictureBytes];

// Look |slot| of the list: the receipt id of an item, anything else is the skull.
EMSCRIPTEN_KEEPALIVE
void WasmSetTrapLook(int slot, int item) {
  if (slot < 0 || slot >= kLooks) return;
  bool native = item >= 0 && item < kNativeIds && kReceiveItemGfx[item] != 0xff;
  g_looks[slot] = native ? (uint8)item : kSkullLook;
}

static uint8 LookOf(uint8 item) {
  uint32 place = player_is_indoors ? dungeon_room_index : 0x400u | BYTE(overworld_screen_index);
  uint32 mixed = (place * 8 + (item - kTrapFirstId)) * 0x9e3779b1u;
  return g_looks[mixed >> 29];
}

static bool WearsSkull(uint8 grant) {
  return SeedTraps_IsTrapId(grant) && LookOf(grant) == kSkullLook;
}

uint8 TrapLook_Of(uint8 item) {
  uint8 look = LookOf(item);
  return look == kSkullLook ? (uint8)kTrapReceipt : look;
}

void TrapLook_Bind(uint8 item) {
  uint8 look = LookOf(item);
  g_bound = true;
  if (look == kSkullLook) {
    memcpy(g_held_art, TrapPicture_Skull(), sizeof(g_held_art));
    memcpy(g_ram + DECODE_SLOT_ADDR, g_held_art, sizeof(g_held_art));
    g_held_row = kSkullRow;
    g_held_shape = kWideSize;
    return;
  }
  DecodeAnimatedSpriteTile_variable(kReceiveItemGfx[look]);
  memcpy(g_held_art, g_ram + DECODE_SLOT_ADDR, sizeof(g_held_art));
  g_held_row = sign8(kWishPond2_OamFlags[look]) ? kAnimatedRow : kWishPond2_OamFlags[look];
  g_held_shape = kReceiveItem_Tab1[look];
}

void TrapLook_FrameEnd(void) {
  if (!g_bound) return;
  for (int k = 0; k < kAncillas; k++) {
    if (ancilla_type[k] != kHoldUpReceipt || ancilla_item_to_link[k] != kTrapReceipt) continue;
    memcpy(g_ram + DECODE_SLOT_ADDR, g_held_art, sizeof(g_held_art));
    return;
  }
  g_bound = false;
}

void TrapLook_WriteWorldArt(uint8 grant) {
  if (WearsSkull(grant)) memcpy(g_ram + DECODE_SLOT_ADDR, TrapPicture_Skull(), kTrapPictureBytes);
}

uint8 TrapLook_WorldRow(uint8 grant, uint8 native) {
  return WearsSkull(grant) ? kSkullRow : native;
}

uint8 TrapLook_WorldShape(uint8 grant, uint8 native) {
  return WearsSkull(grant) ? kWideSize : native;
}

uint8 TrapLook_HeldRow(uint8 item, uint8 native) {
  return g_bound && item == kTrapReceipt ? g_held_row : native;
}

uint8 TrapLook_HeldShape(uint8 item, uint8 native) {
  return g_bound && item == kTrapReceipt ? g_held_shape : native;
}

// The refill is a narrow receipt: a wide look stands four pixels further left, and two higher when the
// item came out of a chest or a hand.
void TrapLook_SpawnOffset(uint8 item, int *x, int *y) {
  if (!g_bound || item != kTrapReceipt || g_held_shape == kReceiveItem_Tab1[item]) return;
  *x -= kNarrowDx;
  if (item_receipt_method == 1 || item_receipt_method == 2) *y -= kNarrowDy;
}
