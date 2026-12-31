/* @layer core-game-hooks @kind native */
// What the host's file select reads from the game's own, and the ways a pointer acts on it.
// See file_select_host.h.
#include "game_hooks_internal.h"
#include "src/load_gfx.h"
#include "src/messaging.h"
#include "handheld/saving.h"
#include "handheld/start_question.h"

enum {
  kModule_Files = 1,
  kModule_Copy = 2,
  kModule_Erase = 3,
  kModule_Name = 4,
  kModule_Start = 27,
  kCopy_From = 3,
  kCopy_To = 4,
  kCopy_Question = 5,
  kErase_Question = 4,
  kFiles_Ready = 5,
  kName_Ready = 3,
  kFiles = 3,
  kNameLetters = 6,
  kFileBytes = 0x500,
  kUsedMark = 0x3e5,
  kGridColumns = 32,
  kGridRowsMost = 16,
  kPageRows = 4,
  kButtonA = 1 << 8,
  kButtonStart = 1 << 3,
};

// The cursor and the files a question is about, under the names select_file.c gives these bytes for itself.
#define selectfile_R16 g_ram[0xc8]
#define selectfile_R18 WORD(g_ram[0xca])
#define selectfile_R20 WORD(g_ram[0xcc])

typedef struct FileView {
  uint16 name[kNameLetters];
  uint16 deaths;
  uint8 used, hearts, sword, shield, mail, gloves;
} FileView;

typedef struct FileSelectView {
  uint8 module, submodule, brightness, cursor;
  uint8 source, target, line_file[2];
  uint8 erased, grid_column, grid_row, box;
  uint8 named, start_places, start_choice, tile_letters;
  FileView files[kFiles];
} FileSelectView;

typedef struct NameGridView {
  uint16 rows, columns;
  uint16 cells[kGridRowsMost * kGridColumns];
} NameGridView;

// What a cell of the grid does. A letter carries kCell_Letter and the name word it writes.
enum { kAsksSaved = 0x80,
       kAsksNewGame = 0x40,
       kNoCopy = 0x20 };

enum {
  kCell_None,
  kCell_Back,
  kCell_Forward,
  kCell_End,
  kCell_Blank,
  kCell_Letter = 0x8000,
};

static FileSelectView g_view;
static NameGridView g_grid;
static const uint8 *g_latin_grid;
static bool g_press;
static int g_shown_offer;  // the page of the offer the host has drawn
static int g_held;         // buttons that were down while that page was not drawn yet
static uint8 g_last_module, g_last_submodule;

static bool On(void) {
  return (enhanced_features2 & kFileSelectHost_Gate) != 0;
}

static bool ThreePlaces(void) {
  int message = dialogue_message_index;
  return message == 0x185 || (message >= 6 && message <= 8);
}

// How many places to start there are, with the bits that say what else is asked.
static uint8 StartLines(void) {
  switch (NewGameOffer_Page()) {
    case kOfferPage_Question:
    case kOfferPage_Waits: return kAsksNewGame | 2;
    case kOfferPage_Refused: return kNoCopy | 1;
    default: break;
  }
  if (SavedPlace_IsAsking()) return kAsksSaved | 2;
  return ThreePlaces() ? 3 : 2;
}

static int LinesOpen(void) {
  switch (NewGameOffer_Page()) {
    case kOfferPage_Waits: return 0;
    case kOfferPage_Refused: return 1;
    default: return ThreePlaces() ? 3 : 2;
  }
}

static bool HoldsGame(int k) {
  return k < kFiles && WORD(g_zenv.sram[k * kFileBytes + kUsedMark]) == 0x55aa;
}

static void ReadFile(int k) {
  const uint8 *file = g_zenv.sram + k * kFileBytes;
  FileView *out = &g_view.files[k];
  memcpy(out->name, file + kSrmOffs_Name, sizeof(out->name));
  out->deaths = WORD(file[kSrmOffs_DiedCounter]);
  out->used = HoldsGame(k);
  out->hearts = file[kSrmOffs_Health] >> 3;
  out->sword = file[kSrmOffs_Sword];
  out->shield = file[kSrmOffs_Shield];
  out->mail = file[kSrmOffs_Armor];
  out->gloves = file[kSrmOffs_Gloves];
}

EMSCRIPTEN_KEEPALIVE
const uint8 *WasmGetFileSelect(void) {
  if (!On() || ChoiceScreen_IsAsking()) return NULL;
  g_view.module = main_module_index;
  g_view.submodule = submodule_index;
  g_view.brightness = INIDISP_copy;
  g_view.cursor = selectfile_R16;
  g_view.source = (uint8)(selectfile_R20 >> 1);
  g_view.target = (uint8)(selectfile_R18 >> 1);
  for (int i = 0, k = 0; k < kFiles; k++) {
    if (k != g_view.source && i < 2) g_view.line_file[i++] = (uint8)k;
    ReadFile(k);
  }
  g_view.erased = subsubmodule_index;
  g_view.grid_column = selectfile_var3;
  g_view.grid_row = selectfile_var5;
  g_view.box = (uint8)NameEntryHost_Cursor();
  g_view.named = selectfile_R16;
  g_view.start_places = StartLines();
  g_view.start_choice = choice_in_multiselect_box;
  g_view.tile_letters = NameGridLatin_On();
  return (const uint8 *)&g_view;
}

static uint16 KanaCell(int row, int column) {
  uint8 cell = SelectUsJaName_Cell(row, column);
  switch (cell) {
    case kNameCellNone: return kCell_None;
    case kNameCellBack: return kCell_Back;
    case kNameCellForward: return kCell_Forward;
    case kNameCellEnd: return kCell_End;
    case kNameCellBlank: return kCell_Blank;
    default: return kCell_Letter | NameGrid_KanaWord(cell);
  }
}

static uint16 LatinCell(uint8 cell) {
  if (NameGridLatin_Letter(&cell)) return kCell_Letter | cell;
  switch (cell) {
    case 0x59: return kCell_None;
    case 0x5a: return kCell_Back;
    case 0x44: return kCell_Forward;
    case 0x6f: return kCell_End;
    default: return kCell_Letter | (uint16)((cell & 0xf0) << 1 | (cell & 0xf));
  }
}

void GameHook_NameFileNoteGrid(const int8 *grid) {
  g_latin_grid = (const uint8 *)grid;
}

EMSCRIPTEN_KEEPALIVE
const uint8 *WasmGetNameGrid(void) {
  if (!On()) return NULL;
  bool kana = SelectUsJaName_On();
  if (!kana && g_latin_grid == NULL) return NULL;
  g_grid.rows = kana ? SelectUsJaName_RowsShown() : kPageRows;
  g_grid.columns = kGridColumns;
  for (int i = 0; i < g_grid.rows * kGridColumns; i++)
    g_grid.cells[i] = kana ? KanaCell(i / kGridColumns, i % kGridColumns) : LatinCell(g_latin_grid[i]);
  return (const uint8 *)&g_grid;
}

static bool LineOpen(int line) {
  int module = main_module_index, sub = submodule_index;
  if (module == kModule_Files) return sub == kFiles_Ready && line < 5;
  if (module == kModule_Copy && sub == kCopy_To) return line < 3;
  if ((module == kModule_Copy && sub == kCopy_Question) || (module == kModule_Erase && sub == kErase_Question)) return line < 2;
  if ((module == kModule_Copy && sub == kCopy_From) || (module == kModule_Erase && sub == kErase_Question - 1))
    return line == 3 || (line < 3 && selectfile_arr1[line] != 0);
  return false;
}

static void PointAtPlace(int place) {
  if (place == choice_in_multiselect_box) return;
  bool three = ThreePlaces();
  choice_in_multiselect_box = (uint8)place;
  dialogue_message_index = (uint16)(place + (three ? 6 : 9));
  Text_LoadCharacterBuffer();
  Text_InitVwfState();
}

// The line under a pointer, counted from 0 as the game counts it. True when the cursor stands on it now.
EMSCRIPTEN_KEEPALIVE
int WasmFileSelectPoint(int line) {
  if (!On() || line < 0) return 0;
  if (main_module_index == kModule_Start) {
    if (line >= LinesOpen()) return 0;
    PointAtPlace(line);
    return 1;
  }
  if (!LineOpen(line)) return 0;
  if (selectfile_R16 != line) sound_effect_2 = 0x20;
  selectfile_R16 = (uint8)line;
  return 1;
}

// The letter under a pointer. The strip and the bar of the game's own picture jump there with it.
EMSCRIPTEN_KEEPALIVE
int WasmFileSelectPointLetter(int row, int column) {
  bool open = main_module_index == kModule_Name && submodule_index == kName_Ready;
  int rows = SelectUsJaName_On() ? SelectUsJaName_RowsShown() : kPageRows;
  if (!On() || !open || row < 0 || row >= rows || column < 0 || column >= kGridColumns) return 0;
  bool turns = row / kPageRows != selectfile_var5 / kPageRows;
  selectfile_var3 = (uint8)column;
  selectfile_var5 = (uint8)row;
  selectfile_var7 = (uint8)(0x83 + 0x10 * (row % kPageRows));
  selectfile_var8 = (uint16)((0x1f0 + 0x10 * column) & 0x1ff);
  selectfile_var9 = selectfile_var11 = 0;
  if (turns) SelectUsJaName_ShowPage();
  return 1;
}

EMSCRIPTEN_KEEPALIVE
int WasmFileSelectPress(void) {
  g_press = On();
  return g_press;
}

// The host has drawn the page that shows this (WasmGetFileSelect, start_places without its count).
EMSCRIPTEN_KEEPALIVE
void WasmFileSelectShown(int asks) {
  g_shown_offer = asks == kAsksNewGame ? kOfferPage_Question : asks == kNoCopy ? kOfferPage_Refused
                                                                               : kOfferPage_None;
}

// The offer of a new game can give up a file, so nobody answers it before its page is on screen. A button
// that was down until then counts only once it has been let go.
static int HoldUntilShown(int inputs) {
  int page = On() ? NewGameOffer_Page() : kOfferPage_None;
  if (page == kOfferPage_None) g_shown_offer = kOfferPage_None;
  if (page != kOfferPage_None && page != g_shown_offer) {
    g_held = inputs;
    return 0;
  }
  g_held &= inputs;
  return inputs & ~g_held;
}

int FileSelectHost_Input(int inputs) {
  if (NameEntryHost_TakeEnd()) inputs |= kButtonStart;
  if (g_press && On()) inputs |= kButtonA;
  g_press = false;
  return HoldUntilShown(inputs);
}

// True on the questions whose first answer destroys a game.
static bool QuestionDestroys(void) {
  if (main_module_index == kModule_Erase) return submodule_index == kErase_Question;
  return main_module_index == kModule_Copy && submodule_index == kCopy_Question && HoldsGame(selectfile_R18 >> 1);
}

void FileSelectHost_FrameEnd(void) {
  bool is_new = main_module_index != g_last_module || submodule_index != g_last_submodule;
  g_last_module = main_module_index;
  g_last_submodule = submodule_index;
  if (is_new && On() && QuestionDestroys()) selectfile_R16 = 1;
  if (is_new) NameEntryHost_Open();
}
