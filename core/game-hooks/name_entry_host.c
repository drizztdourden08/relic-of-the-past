/* @layer core-game-hooks @kind native */
// The name of a new file, typed from the host's keyboard. See name_entry_host.h.
#include "game_hooks_internal.h"
#include "src/load_gfx.h"

enum {
  kModule_Name = 4,
  kName_Ready = 3,
  kLetters = 6,
  kBlankWord = 0xa9,
  kFileBytes = 0x500,
  kSound_Letter = 0x2b,
  kSound_Refused = 0x3c,
  kSound_Leave = 0x2c,
  kGridHeadBytes = 4,
  kLetterCell = 0x8000,
};

void ReturnToFileSelect(void);
const uint8 *WasmGetNameGrid(void);

static uint8 g_cursor;
static bool g_draw, g_end;

static bool Ready(void) {
  bool on = (enhanced_features2 & kFileSelectHost_Gate) != 0;
  return on && main_module_index == kModule_Name && submodule_index == kName_Ready;
}

static uint16 *Name(void) {
  return (uint16 *)(g_zenv.sram + attract_legend_ctr + kSrmOffs_Name);
}

static int Length(void) {
  int n = kLetters;
  while (n > 0 && Name()[n - 1] == kBlankWord) n--;
  return n;
}

static uint8 BoxOf(int cursor) {
  return (uint8)(cursor < kLetters ? cursor : kLetters - 1);
}

int NameEntryHost_Cursor(void) {
  // The game moved its own cursor since: that one counts.
  if (selectfile_var4 != BoxOf(g_cursor)) g_cursor = selectfile_var4;
  return g_cursor;
}

static void SetCursor(int cursor) {
  g_cursor = (uint8)cursor;
  selectfile_var4 = BoxOf(cursor);
}

void NameEntryHost_Open(void) {
  g_draw = g_end = false;
  if (Ready()) SetCursor(Length());
}

static bool InGrid(uint16 word) {
  const uint8 *grid = WasmGetNameGrid();
  if (grid == NULL) return false;
  const uint16 *cells = (const uint16 *)(grid + kGridHeadBytes);
  int count = WORD(grid[0]) * WORD(grid[2]);
  for (int i = 0; i < count; i++) {
    if (cells[i] == (kLetterCell | word)) return true;
  }
  return false;
}

static int Refuse(void) {
  sound_effect_1 = kSound_Refused;
  return 0;
}

static int Changed(int cursor) {
  SetCursor(cursor);
  g_draw = true;
  sound_effect_1 = kSound_Letter;
  return 1;
}

/** Writes a name word at the cursor and moves what is behind it on. 0xa9 is a space. 0 when it cannot. */
EMSCRIPTEN_KEEPALIVE
int WasmNameEntryWrite(int word) {
  if (!Ready()) return 0;
  int at = NameEntryHost_Cursor();
  uint16 *name = Name();
  if (word != kBlankWord && !InGrid((uint16)word)) return 0;
  if (at >= kLetters || name[kLetters - 1] != kBlankWord) return Refuse();
  memmove(name + at + 1, name + at, (kLetters - 1 - at) * sizeof(*name));
  name[at] = (uint16)word;
  return Changed(at + 1);
}

/** Takes the letter before the cursor away and closes the gap. */
EMSCRIPTEN_KEEPALIVE
int WasmNameEntryErase(void) {
  if (!Ready()) return 0;
  int at = NameEntryHost_Cursor();
  if (at == 0) return Refuse();
  uint16 *name = Name();
  memmove(name + at - 1, name + at, (kLetters - at) * sizeof(*name));
  name[kLetters - 1] = kBlankWord;
  return Changed(at - 1);
}

/** Puts the cursor before box |box|, at most behind the name. */
EMSCRIPTEN_KEEPALIVE
int WasmNameEntryMoveTo(int box) {
  if (!Ready() || box < 0) return 0;
  int now = NameEntryHost_Cursor(), last = Length() > now ? Length() : now;
  int to = box < last ? box : last;
  if (to == now) return 0;
  SetCursor(to);
  sound_effect_2 = 0x20;
  return 1;
}

/** Ends the name entry the way the game does it, on its next frame. 0 for a name without a letter. */
EMSCRIPTEN_KEEPALIVE
int WasmNameEntryEnd(void) {
  if (!Ready()) return 0;
  if (Length() == 0) return Refuse();
  g_end = true;
  return 1;
}

/** Back to the files. The file stays empty and nothing is saved. */
EMSCRIPTEN_KEEPALIVE
int WasmNameEntryLeave(void) {
  if (!Ready()) return 0;
  memset(g_zenv.sram + attract_legend_ctr, 0, kFileBytes);
  ReturnToFileSelect();
  irq_flag = 0xff;
  sound_effect_1 = kSound_Leave;
  return 1;
}

void NameEntryHost_Draw(void) {
  if (!g_draw) return;
  g_draw = false;
  FileName_DrawBoxes(Name());
}

bool NameEntryHost_TakeEnd(void) {
  bool end = g_end && Ready();
  g_end = false;
  return end;
}
