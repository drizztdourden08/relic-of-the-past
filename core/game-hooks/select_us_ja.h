/* @layer core-game-hooks @kind native */
// The US file select layout drawn with a Japanese set's words (select_us_ja_labels.c,
// select_us_ja_stripes.c, select_us_ja_frame.c, and the name entry's select_us_ja_naming.c, select_us_ja_name_grid.c).
// Included from game_hooks.h.
//
// The select, copy and erase screens keep the vendored US tilemaps, frame and stripes. Every BG3 stripe
// they send passes through GameHook_SelectStripes before it reaches VRAM: each US label is replaced by
// the Japanese line the set's own screens draw (read at runtime from its tilemaps and stripes, extracted
// from the user's Japanese cartridge), placed at the US label's spot and pulled in to fit the US plate,
// and every other tile is moved onto the Japanese tilemap font (names, digits, blanks, hearts).
// Gate: kLangGfx_Menus with a ready Japanese set and the US layout active on the screen.
#pragma once
#include "src/types.h"

enum { kSelectUsJaLineMax = 32 };

// Whether the Japanese set carries every source the US-layout labels read.
bool SelectUsJa_Ready(void);

// The Japanese line that replaces the US label stripe at |row|, |col| (BG3 screen 0), |len| words long,
// on |screen| (kSelectScreen_*): its tilemap words, in the palette the set draws them with, into |tiles|
// and its first column into |start|. Returns the tile count (0 for a label with no Japanese words), or -1 when no label sits there.
int SelectUsJa_Label(int screen, int row, int col, int len, uint16 *tiles, int *start);

// The non-BG3 stripe at |p| copied into |out|, the select screen's header frame widened by one tile on
// its right (select_us_ja_frame.c). Returns the bytes written, -1 when |room| is too small.
int SelectUsJa_FrameStripe(int screen, const uint8 *p, uint8 *out, int room);

// BG3 word |w| with a Japanese glyph's palette (7) moved to the US text palette (6); others unchanged.
uint16 SelectUsJa_TextWord(uint16 w);

// Called by the NMI with the stripe stream |p| it is about to draw for nmi_load_bg_from_vram |source|.
// Returns the stream to draw: |p| itself, or the translated copy on the US layout with Japanese words.
const uint8 *GameHook_SelectStripes(const uint8 *p, int source);

// The name entry in the US layout with a Japanese set (select_us_ja_naming.c, select_us_ja_name_grid.c):
// the set's kana grid shown three rows at a time in the US grid's first three rows, its control row
// (back, forward, End) in the fourth, read at runtime from the set's name entry tilemap and grid table.
// Moving down from the control row turns to the next page, up from a page's first row to the previous
// page's control row; the grid wraps after the last page.

// Whether the set carries the name entry's tilemap and a grid with a control row.
bool SelectUsJaName_Ready(void);

// The name entry runs the US layout with a Japanese set (the gate is on and the set ready).
bool SelectUsJaName_On(void);

// select_file.c NameFile_DoTheNaming, through GameHook_NameFileJapanese: one frame of the grid. True
// when it handled the frame; false hands it to the vendored code (off, or End with a name).
bool SelectUsJaName_Frame(void);

// The page selectfile_var5 is on, appended to |out| as BG3 stripes over the US grid rows (with the
// control row when |controls|). Returns the bytes written, -1 when |room| is too small.
int SelectUsJaName_AppendPage(uint8 *out, int room, bool controls);

// The Japanese cartridge's name entry title (select_us_ja_name_header.c), appended to |out| as a BG1
// stripe centred in the US header box, its tiles put in VRAM. Returns the bytes written (0 when neither
// the pack nor the set carries the sheet), -1 when |room| is too small.
int SelectUsJaName_AppendHeader(uint8 *out, int room);

// The name entry's upload stream |p|, with the page appended once a page turn asked for it.
const uint8 *SelectUsJaName_Upload(const uint8 *p);

// Asks the next upload to redraw the page rows.
void SelectUsJaName_TurnPage(void);

// The page of selectfile_var5 comes up with the bar on its row (select_us_ja_naming.c).
void SelectUsJaName_ShowPage(void);

// The cell at column |col| of virtual row |v| (page v / 4, its fourth row the control row), or
// kNameCellNone past the grid's last row.
uint8 SelectUsJaName_Cell(int v, int col);

// The virtual rows over every page, after which the grid wraps.
int SelectUsJaName_RowsShown(void);
