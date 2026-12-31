/* @layer core-game-hooks @kind native */
// The tight item menu in the one font of the cartridge: the names, the actions and the headings, which
// stand on the frames as they do there. The menu's own words stay what they are under it.
#include "drawn_picture.h"
#include "handheld.h"
#include "menu_words.h"
#include "menus.h"

#include "game_hooks_internal.h"
#include "gba_alttp_internal.h"
#include "snes/ppu.h"
#include "src/hud.h"

enum {
  kLayer = 2,
  kSide = 32,
  kMenuMap = 0x6800,  // the menu hangs below the HUD on their layer (nmi.c, kNmiVramAddrs)
  kTileWords = 8,
  kTileMask = 0x3ff,
  kFirstTile = 0x180,  // the tiles of the text box, free while the item menu is open
  kTiles = 96,
  kInside = 0x24f5,
  kCorner = 0xfb,
  kWordColors = 0x2400,
  kActionColors = 0x2c00,
  kItemMenu = 1,
  kTop = 5,
  kNameRow = 8,
  kProgressRow = 11,
  kProgressEnd = 19,
  kLowRow = 20,  // the lower boxes, one row higher than in the menu with gaps
  kDungeonRow = 25,
  kActionRow = 22,
  kActionColumn = 4,
  kActionStep = 5,
  kActions = 6,
  kActionsWide = 15,
  kLabelColumn = 2,
  kRightBox = 20,
  kStageDarkWorld = 3,
};

typedef struct Sheet {
  uint16 *map, *tiles;
  const uint16 *pictures;
  uint16 taken[kTiles];
  int count;
} Sheet;

static uint16 *Cell(Sheet *sheet, int column, int row) {
  return &sheet->map[row * kSide + column];
}

static bool IsCorner(Sheet *sheet, int column, int row) {
  return (*Cell(sheet, column, row) & kTileMask) == kCorner;
}

static int TileOf(Sheet *sheet, uint16 picture) {
  int i = 0;
  while (i < sheet->count && sheet->taken[i] != picture) i++;
  if (i == kTiles)
    return -1;
  if (i == sheet->count) {
    sheet->taken[sheet->count++] = picture;
    memcpy(sheet->tiles + (kFirstTile + i) * kTileWords, sheet->pictures + picture * kTileWords, kTileWords * sizeof(uint16));
  }
  return kFirstTile + i;
}

static void PutWords(Sheet *sheet, uint16 *cell, const uint16 *words, int count, uint16 colors, bool clears) {
  for (int i = 0; i < count; i++) {
    int tile = words == NULL || words[i] == kMenuWord_None ? -1 : TileOf(sheet, words[i]);
    if (tile >= 0) cell[i] = (uint16)(colors | tile);
    else if (clears) cell[i] = kInside;
  }
}

static void PutName(Sheet *sheet, const MenuWords *words, int right) {
  const uint16 *name = MenuWords_NameOf(words, *GetCurrentItemButtonPtr(GetCurrentItemButtonIndex()));
  for (int line = 0; line < 2; line++)
    PutWords(sheet, Cell(sheet, right + 1, kNameRow + line), name == NULL ? NULL : name + line * kMenuWord_NameWide, kMenuWord_NameWide, kWordColors, true);
}

// Three words a row. A word that leaves its last cell free stands one cell further right, so the first one keeps
// its distance.
static void PutActions(Sheet *sheet, const MenuWords *words) {
  static const uint8 kBits[kActions] = {0x80, 0x40, 0x20, 0x08, 0x04, 0x02};
  for (int line = 0; line < 2; line++)
    PutWords(sheet, Cell(sheet, kActionColumn, kActionRow + line * 2), NULL, kActionsWide, 0, true);
  for (int i = 0; i < kActions; i++) {
    bool is_lift = i == kMenuAction_Lift;
    if (!(link_ability_flags & kBits[i]) && !(is_lift && link_item_gloves))
      continue;
    const uint16 *word = words->actions[is_lift && link_item_gloves ? kMenuAction_Lift2 + (link_item_gloves != 1) : i];
    int place = i % 3, gap = place != 0 && word[kMenuWord_ActionWide - 1] == kMenuWord_None;
    PutWords(sheet, Cell(sheet, kActionColumn + place * kActionStep + gap, kActionRow + i / 3 * 2), word, kMenuWord_ActionWide, kActionColors, false);
  }
}

// The heading goes from the first line of the box to its frame.
static void PutHeading(Sheet *sheet, int box, int row, const uint16 *words) {
  PutWords(sheet, Cell(sheet, box + 1, row + 1), NULL, kMenuWord_HeadingWide, 0, true);
  PutWords(sheet, Cell(sheet, box + 1, row), words, kMenuWord_HeadingWide, kWordColors, false);
}

void MenuWords_Draw(struct Ppu *ppu) {
  if (!Handheld(kHandheld_TightMenu) || main_module_index != MODULE_MENU || submodule_index != kItemMenu || g_pause_hide_mask)
    return;
  Sheet sheet = {0};
  const MenuWords *words = MenuWords_Now(&sheet.pictures);
  bool apart = GameHook_BottlesApart();
  int left = apart ? 0 : 1, right = kRightBox + apart;
  sheet.map = &ppu->vram[kMenuMap];
  sheet.tiles = &ppu->vram[ppu->bgLayer[kLayer].tileAdr];
  if (words == NULL || !IsCorner(&sheet, left, kTop) || !IsCorner(&sheet, right, kTop))
    return;
  DrawnPicture_Keep(ppu);
  PutName(&sheet, words, right);
  PutWords(&sheet, Cell(&sheet, left + kLabelColumn, kTop), words->items_label, kMenuWord_HeadingWide, kWordColors, false);
  PutWords(&sheet, Cell(&sheet, left + kLabelColumn, kLowRow), words->actions_label, kMenuWord_HeadingWide, kWordColors, false);
  PutActions(&sheet, words);
  if (!IsCorner(&sheet, right, kProgressEnd))
    return;  // the box of the bottles stands there
  if (!GbaAlttp_IsBakedRoomActive())
    PutHeading(&sheet, right, kProgressRow, sram_progress_indicator < kStageDarkWorld ? words->pendants : words->crystals);
  PutHeading(&sheet, right, kLowRow, words->equipment);
  if (BYTE(cur_palace_index_x2) != 0xff)
    PutWords(&sheet, Cell(&sheet, right + 1, kDungeonRow), NULL, kMenuWord_HeadingWide, 0, true);
}
