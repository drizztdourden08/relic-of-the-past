/* @layer core-game-hooks @kind native */
/**
 * The riddle quest's two gifts, held up over the player's head.
 *
 * The cartridge has an item number for each: one for the basket and one per sword level for
 * the technique. The base game has none of them, and neither is an item of this port's
 * inventory, so nothing is told to the item tracker. The base game's own hold-up is run for
 * an item the cartridge holds up the same way (same size, same offsets, same colours; the
 * import checks that against the cartridge's tables), the byte that item writes is put back,
 * and the picture is replaced with the cartridge's.
 */
#include "gba_alttp_internal.h"

#include <string.h>

#include "src/ancilla.h"
#include "src/load_gfx.h"
#include "src/misc.h"
#include "src/player.h"
#include "src/variables.h"

enum {
  kReceiptAncilla = 0x22,
  kAncillaSlots = 5,
  kReceiptSlotLimit = 4,
  kHoldFrames = 0x60,
  kMessageFrame = 1,
  /* Where the base game keeps the held picture until the screen takes it. */
  kHeldPictureRam = 0xbd40,
  kSwordTaken = 0xff,
  kSwordLevels = 5,
};

static int ReceiptOf(uint8 carrier) {
  for (int i = 0; i < kAncillaSlots; i++) {
    if (ancilla_type[i] == kReceiptAncilla && ancilla_item_to_link[i] == carrier)
      return i;
  }
  return -1;
}

// The pose and the hold-up of a gift handed over by a person, with the carrier's own write
// undone. False when no hold-up could start; the player is then left as he was.
static bool HoldUp(uint8 carrier) {
  uint8 *written = &g_ram[kMemoryLocationToGiveItemTo[carrier]];
  uint8 kept = *written;
  uint8 state = link_player_handler_state;
  link_receiveitem_index = carrier;
  link_receiveitem_var1 = kHoldFrames;
  item_receipt_method = 0;
  link_state_bits = 0;
  button_mask_b_y = 0;
  bitfield_for_a_button = 0;
  button_b_frames = 0;
  link_speed_setting = 0;
  link_cant_change_direction = 0;
  link_item_in_hand = 0;
  link_position_mode = 0;
  player_handler_timer = 0;
  link_player_handler_state = kPlayerState_HoldUpItem;
  link_pose_for_item = 1;
  link_disable_sprite_damage = 1;
  AncillaAdd_ItemReceipt(kReceiptAncilla, kReceiptSlotLimit, 0);
  *written = kept;
  if (ReceiptOf(carrier) < 0) {
    link_player_handler_state = state;
    link_receiveitem_index = 0;
    link_pose_for_item = 0;
    link_disable_sprite_damage = 0;
    return false;
  }
  Link_CancelDash();
  return true;
}

void GbaAlttpKeepHeldPicture(uint8 carrier, MemBlk picture) {
  if (picture.size != 0 && ReceiptOf(carrier) >= 0)
    memcpy(&g_ram[kHeldPictureRam], picture.ptr, picture.size);
}

bool GbaAlttpHoldUpPicture(uint8 carrier, MemBlk picture) {
  if (!HoldUp(carrier))
    return false;
  GbaAlttpKeepHeldPicture(carrier, picture);
  return true;
}

bool GbaAlttpHoldUpSword(uint8 carrier, const uint8 *graphic_of_level) {
  if (!HoldUp(carrier))
    return false;
  // The carrier wrote its own sword level before the sword art was loaded. With the level
  // put back, the picture of the level the player has is decoded and his own sword art
  // loaded again.
  uint8 level = link_sword_type == kSwordTaken ? kSwordLevels - 1 : link_sword_type;
  if (level >= kSwordLevels)
    return true;
  DecodeAnimatedSpriteTile_variable(graphic_of_level[level]);
  if (link_sword_type != kSwordTaken)
    DecompressSwordGraphics();
  Palette_Load_Sword();
  return true;
}

bool GbaAlttpHeldAtMessagePoint(uint8 carrier) {
  int receipt = ReceiptOf(carrier);
  return receipt < 0 || ancilla_aux_timer[receipt] <= kMessageFrame;
}
