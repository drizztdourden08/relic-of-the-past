/* @layer core-game-hooks @kind native */
#include "menu_words.h"
#include "menus.h"

#include "game_hooks_internal.h"
#include "gba_alttp_internal.h"
#include "src/assets.h"
#include "src/hud.h"

enum { kLanguages = 5,
       kCodeLetters = 2,
       kBaseOfMap = 2,
       kPlaces = 21,
       kBow = 1,
       kMirror = 20 };

// The order of MENU_LANGUAGES (menu-words-source.constants.ts).
static const char kCodes[kLanguages][kCodeLetters + 1] = {"us", "fr", "de", "es", "it"};

static int g_language;

static bool StartsWith(MemBlk text, const char *code) {
  return text.size >= kCodeLetters && memcmp(text.ptr, code, kCodeLetters) == 0;
}

// The base of a set says whose words its menu has. English when the game runs in its own.
void MenuWords_NoteLanguage(const char *code) {
  g_language = 0;
  if (code == NULL)
    return;
  for (int i = 0; kDialogueMap(i).ptr != NULL; i++) {
    MemBlk name = FindIndexInMemblk(kDialogueMap(i), 0);
    if (name.size != strlen(code) || memcmp(name.ptr, code, name.size) != 0)
      continue;
    MemBlk base = FindIndexInMemblk(kDialogueMap(i), kBaseOfMap);
    g_language = -1;
    for (int k = 0; k < kLanguages; k++)
      if (StartsWith(base, kCodes[k])) g_language = k;
    return;
  }
}

const MenuWords *MenuWords_Now(const uint16 **tiles) {
  bool is_own = LANG_PICK(uint16, kLangTbl_HudItem, NULL) == NULL;
  int language = is_own ? 0 : g_language;
  if (!GbaAlttp_IsAvailable() || language < 0)
    return NULL;
  MemBlk record = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetMenuWords), language);
  if (record.ptr == NULL || record.size <= sizeof(MenuWords))
    return NULL;
  *tiles = (const uint16 *)(record.ptr + sizeof(MenuWords));
  return (const MenuWords *)record.ptr;
}

static const uint16 *BottleName(const MenuWords *words, int bottle) {
  int content = bottle >= 1 && bottle <= 4 ? link_bottle_info[bottle - 1] : 0;
  return content >= 1 && content <= 8 ? words->bottles[content - 1] : NULL;
}

const uint16 *MenuWords_NameOf(const MenuWords *words, int item) {
  // The cartridge's list has six names a row, a bottle at the end of each and the shovel before the canes.
  static const uint8 kPlace[kPlaces] = {0, 0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 18, 19, 20, 21, 22};
  enum { kFluteName = 14,
         kShovelName = 18 };
  if (item >= kHudItem_Bottle1)
    return BottleName(words, item - kHudItem_Bottle1 + 1);
  if (item <= 0 || item >= kPlaces)
    return NULL;
  if (item == kHudItem_BottleOld && !GameHook_BottlesApart())
    return BottleName(words, link_item_bottle_index);
  if (item == kHudItem_Mushroom && link_item_mushroom >= 2)
    return words->powder;
  if (item == kMirror && link_item_mirror >= 2)
    return words->mirror;
  if (item == kBow && link_item_bow >= 2)
    return words->bows[link_item_bow - 2 < 3 ? link_item_bow - 2 : 2];
  if (item == kHudItem_Flute)
    return words->items[link_item_flute == 1 ? kShovelName : kFluteName];
  return words->items[kPlace[item]];
}
