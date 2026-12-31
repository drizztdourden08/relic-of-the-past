/* @layer core-game-hooks @kind native */
// The words of the cartridge's item menu (packages/asset-extraction/src/sources/gba-alttp/menu-words-source):
// every one a row of cells that name a tile of the one font, or kMenuWord_None.
#ifndef HANDHELD_MENU_WORDS_H
#define HANDHELD_MENU_WORDS_H

#include "src/types.h"

enum {
  kMenuWord_None = 0xffff,
  kMenuWord_NameWide = 8,
  kMenuWord_ActionWide = 5,
  kMenuWord_HeadingWide = 8,
};

enum { kMenuAction_Lift,
       kMenuAction_Read,
       kMenuAction_Talk,
       kMenuAction_Pull,
       kMenuAction_Run,
       kMenuAction_Swim,
       kMenuAction_Lift2,
       kMenuAction_Lift3,
       kMenuAction_Count };

typedef struct MenuWords {
  uint16 items[24][16];
  uint16 bottles[8][16];
  uint16 powder[16];
  uint16 mirror[16];
  uint16 flutes[2][16];
  uint16 bows[3][16];
  uint16 actions[kMenuAction_Count][kMenuWord_ActionWide];
  uint16 pendants[kMenuWord_HeadingWide];
  uint16 crystals[kMenuWord_HeadingWide];
  uint16 equipment[kMenuWord_HeadingWide];
  uint16 items_label[kMenuWord_HeadingWide];
  uint16 actions_label[kMenuWord_HeadingWide];
} MenuWords;

/** The words of the language the menu shows, and the pictures behind them. NULL without the cartridge or for a language it lacks. */
const MenuWords *MenuWords_Now(const uint16 **tiles);

/** The name of the item under the cursor, two lines of eight cells. NULL for none. */
const uint16 *MenuWords_NameOf(const MenuWords *words, int item);

/** The game has changed its language to |code|. Call site: GameHook_LanguageScreens (language_screens.c). */
void MenuWords_NoteLanguage(const char *code);

#endif  // HANDHELD_MENU_WORDS_H
