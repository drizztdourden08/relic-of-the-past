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
// The item on its way into a receipt. From there on its number stands with the receipt itself, in a byte the
// game leaves at 0 for one, so a state saved while he holds the item up still knows it.
static SESSION_MARK int g_coming = kNothing;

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
  g_coming = number;
  Mods_Found(number);
  return true;
}

void ModItems_Give(int number) {
  if (!HoldUp(number - kModItem_First)) return;
  item_receipt_method = 0;
  GameHook_NpcOverrideBypassOnce();
  Link_ReceiveItem(kStandIn, 0);
}

uint8 ModItems_FromChest(uint8 item) {
  return item >= kFirstNumber && HoldUp(item - kFirstNumber) ? kStandIn : item;
}

static bool IsStandIn(int k) { return ancilla_type[k] == kReceiptAncilla && ancilla_item_to_link[k] == kStandIn; }

static int Held(void) {
  if (!ModItems_Any()) return kNothing;
  if (g_coming != kNothing) return g_coming;
  for (int k = 0; k < kAncillas; k++)
    if (IsStandIn(k) && ancilla_U[k] >= kFirstNumber && ancilla_U[k] - kFirstNumber < g_count) return ancilla_U[k] - kFirstNumber;
  return kNothing;
}

void ModItems_Received(void) {
  if (g_coming == kNothing) return;
  for (int k = 0; k < kAncillas; k++)
    if (IsStandIn(k)) ancilla_U[k] = (uint8)(kFirstNumber + g_coming);
  g_coming = kNothing;
}

bool ModItems_StandsIn(uint8 item) { return item == kStandIn && Held() != kNothing; }

int ModItems_PictureOf(uint8 item) { return ModItems_StandsIn(item) ? kFirstNumber + Held() : kNothing; }

int ModItems_LineOf(uint8 item) {
  int held = item == kStandIn ? Held() : kNothing;
  return held != kNothing && Mods_LineExists(g_lines[held]) ? g_lines[held] : kNothing;
}
