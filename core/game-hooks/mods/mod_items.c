/* @layer core-game-hooks @kind native */
// Items that mods bring along, with a picture and a line of their own.
//
// The game's receipts are a table of 76, all taken, so an item of a mod borrows one: ten bombs, whose
// picture is a full 16x16. While the player holds it up the receipt pays nothing, shows the mod's picture
// and says the mod's line. What the item does is the matter of a rule, which is told as he gets it
// (kModHook_Found). Whether he has it stands in the memory of the mod, never in the save block.
//
// The picture is an item of the sprite pack table (sprite_replace.h), numbered after the game's receipts.
// A chest in a room of a mod holds its item under the same number. The game reads a number that high as a
// chest that stays shut, so it is exchanged right where the chest was opened.
#include "../game_hooks_internal.h"
#include "../receipt_now.h"
#include "../session_marks.h"
#include "mod_hooks.h"
#include "mod_items.h"
#include "mod_lines.h"
#include "src/player.h"

enum { kMostItems = 32,
       kFirstNumber = 0x80,
       kStandIn = 0x31,
       kReceiptAncilla = 0x22,
       kAncillas = 10,
       kNothing = -1 };

static uint16 g_lines[kMostItems];
static int g_count;
static SESSION_MARK int g_held = kNothing;

// The line of each item, two bytes each. Returns how many were taken.
EMSCRIPTEN_KEEPALIVE
int WasmSetModItems(const uint8 *bytes, int size) {
  g_count = 0;
  if (bytes == NULL || size <= 0 || size % 2 != 0 || size / 2 > kMostItems) return 0;
  memcpy(g_lines, bytes, (size_t)size);
  return g_count = size / 2;
}

bool ModItems_Any(void) {
  return g_count != 0 && (g_wanted_gate_words[3] & kFeatures3_VanillaSafe) == 0;
}

static bool HoldUp(int number) {
  if (!ModItems_Any() || number < 0 || number >= g_count) return false;
  g_held = number;
  Mods_Found(number);
  return true;
}

void ModItems_Give(int number) {
  if (!HoldUp(number)) return;
  item_receipt_method = 0;
  GameHook_NpcOverrideBypassOnce();
  Link_ReceiveItem(kStandIn, 0);
}

uint8 ModItems_FromChest(uint8 item) {
  return item >= kFirstNumber && HoldUp(item - kFirstNumber) ? kStandIn : item;
}

bool ModItems_StandsIn(uint8 item) { return g_held != kNothing && item == kStandIn; }

int ModItems_PictureOf(uint8 item) { return ModItems_StandsIn(item) ? kFirstNumber + g_held : kNothing; }

int ModItems_LineOf(uint8 item) {
  return ModItems_StandsIn(item) && Mods_LineExists(g_lines[g_held]) ? g_lines[g_held] : kNothing;
}

void ModItems_FrameEnd(void) {
  if (g_held == kNothing) return;
  for (int k = 0; k < kAncillas; k++)
    if (ancilla_type[k] == kReceiptAncilla && ancilla_item_to_link[k] == kStandIn) return;
  g_held = kNothing;
}
