/* @layer core-game-hooks @kind native */
/**
 * Link holding up a part of the Four Sword.
 *
 * The cartridge's four items 0x4C to 0x4F show the engine's sword picture (receipt art 0x18),
 * narrow, in sprite colour row 9, with no text box, and write nothing but the part's bit
 * (receive tables read at ROM 0x080A1588). The engine has no such items. The part is shown
 * through a receipt that hands nothing over by itself, the magic refill 0x45, the way a
 * foreign item is shown (foreign_item.c): while a part is held up that receipt pays nothing,
 * its tiles are the sword's, and it is drawn in the engine's sprite row 1 with the part's own
 * colours (gba_altar_sword.c).
 *
 * The hold-up is bound to the live receipt: a frame end that finds no receipt of the refill
 * alive drops it. It is session state and never saved. Nothing here runs unless a part was
 * taken from an altar or one of the four items arrived, and both need the dungeon's gate.
 */
#include "gba_sword_parts.h"

#include "game_hooks_internal.h"
#include "session_marks.h"
#include "src/variables.h"

enum {
  kReceiptAncilla = 0x22,
  kAncillas = 10,
  kRefillReceipt = 0x45,
  kSwordArt = 0x18,
  kSwordRow = 1,
  kTextModule = 14,
  kNoPart = -1,
};

static SESSION_MARK int8 s_held_part = kNoPart;

uint8 GbaAlttp_SwordPartPresentation(void) {
  return kRefillReceipt;
}

uint8 GbaSwordReceipt_HoldUp(int part) {
  s_held_part = (int8)part;
  return kRefillReceipt;
}

static bool Shows(uint8 item) {
  return s_held_part != kNoPart && item == kRefillReceipt;
}

bool GbaAlttp_SwordReceiptPaysNothing(uint8 item) {
  return Shows(item);
}

void GbaAlttp_SwordReceiptTilesDecoded(uint8 item) {
  if (Shows(item))
    GameHook_DecodeReceiptTiles(kSwordArt);
}

uint8 GbaAlttp_SwordReceiptPalette(uint8 item, uint8 native) {
  return Shows(item) ? kSwordRow : native;
}

static bool ReceiptAlive(void) {
  for (int k = 0; k < kAncillas; k++) {
    if (ancilla_type[k] == kReceiptAncilla && ancilla_item_to_link[k] == kRefillReceipt)
      return true;
  }
  return false;
}

// A text box decodes other tiles over the receipt's (receipt_gfx_guard.c), so the sword's are
// decoded again while one is up.
void GbaAlttp_SwordFrameEnd(void) {
  if (s_held_part != kNoPart && !ReceiptAlive())
    s_held_part = kNoPart;
  if (s_held_part != kNoPart) {
    GbaAltarSword_ShowColours(s_held_part);
    if (main_module_index == kTextModule)
      GameHook_DecodeReceiptTiles(kSwordArt);
  }
  GbaAltarSword_FrameEnd(s_held_part != kNoPart);
}
