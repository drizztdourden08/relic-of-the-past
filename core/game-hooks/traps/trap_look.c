/* @layer core-game-hooks @kind native */
// How a trap looks. The host fills a list of looks: a native item a player would like, or the skull. Which
// one a trap wears comes from its kind and the place, so it does not change while Link looks at it and the
// same kind wears something else elsewhere.
//
// The texts name what is seen, so packages/randomizer/src/client/seen-item/ does the sum of LookOf again:
// change both together.
//
// That holds for the shelf and the ground, where a native look draws through the ordinary receipt of its item.
// Once Link has the trap the receipt is the magic refill (seed_traps.c), and it shows what the trap is: he
// starts (trap_start.c), then holds up its own picture (trap_reveal_art.c).
#include "game_hooks_internal.h"
#include "decode_slot.h"
#include "src/sprite.h"
#include "traps/seed_traps.h"
#include "traps/trap_reveal.h"

enum { kLooks = 8,
       kSkullLook = 0xff,
       kNativeIds = 76,
       kSkullRow = 4,
       kWideSize = 2,
       kNarrowDx = 4,
       kNarrowDy = 2,
       kHoldUpReceipt = 0x22,
       kFramesPerDrawing = 4,
       kAncillas = 10 };

static uint8 g_looks[kLooks] = {kSkullLook, kSkullLook, kSkullLook, kSkullLook, kSkullLook, kSkullLook, kSkullLook, kSkullLook};
static bool g_bound;
static uint8 g_held_art[kTrapDrawings][kTrapPictureBytes];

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

static void DrawHeld(TrapKind kind) {
  for (int step = 0; step < kTrapDrawings; step++) TrapReveal_Draw(kind, step, g_held_art[step]);
  g_bound = true;
}

void TrapLook_StateLoaded(uint8 held) {
  TrapStart_End();
  g_bound = false;
  if (held >= 1 && held <= kTrapKinds) DrawHeld((TrapKind)(held - 1));
}

void TrapLook_Bind(uint8 item) {
  DrawHeld((TrapKind)(item - kTrapFirstId));
  TrapStart_Begin();
  memset(g_ram + DECODE_SLOT_ADDR, 0, kTrapPictureBytes);
}

static const uint8 *ShownArt(int k) {
  static const uint8 kNothing[kTrapPictureBytes];
  return TrapStart_Holds(k) ? kNothing : g_held_art[frame_counter / kFramesPerDrawing % kTrapDrawings];
}

void TrapLook_FrameEnd(void) {
  if (!g_bound) return;
  for (int k = 0; k < kAncillas; k++) {
    if (ancilla_type[k] != kHoldUpReceipt || ancilla_item_to_link[k] != kTrapReceipt) continue;
    memcpy(g_ram + DECODE_SLOT_ADDR, ShownArt(k), kTrapPictureBytes);
    return;
  }
  g_bound = false;
  TrapStart_End();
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
  return g_bound && item == kTrapReceipt ? kSkullRow : native;
}

uint8 TrapLook_HeldShape(uint8 item, uint8 native) {
  return g_bound && item == kTrapReceipt ? kWideSize : native;
}

// The refill is a narrow receipt: a wide picture stands four pixels further left, and two higher when the
// item came out of a chest or a hand.
void TrapLook_SpawnOffset(uint8 item, int *x, int *y) {
  if (!g_bound || item != kTrapReceipt) return;
  *x -= kNarrowDx;
  if (item_receipt_method == 1 || item_receipt_method == 2) *y -= kNarrowDy;
}
