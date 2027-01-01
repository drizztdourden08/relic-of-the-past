/* @layer core-game-hooks @kind native */
// The file select drawn by the host (file_select_host.c). Included from game_hooks.h.
//
// The game's own screens keep running underneath and stay the only truth: which screen is open, where the
// cursor is, what the files hold. The host reads that, and a mouse or a finger moves the same cursor and
// presses the same button a pad does.
// Gate: kFileSelectHost_Gate, bit 21 of gate word 2. Off, the reads answer NULL and nothing is written.
#pragma once
#include "src/types.h"

enum { kFileSelectHost_Gate = 1u << 21 };

// Beside the count of lines, what a page before the start of a game asks.
enum { kAsksSaved = 0x80,
       kAsksNewGame = 0x40,
       kNoCopy = 0x20 };

bool FileSelectHost_On(void);
bool FileSelectHost_CoversScreen(void);
bool FileSelectHost_HidesStartText(void);

// The lines of the page before the start of a game, with the bits above (file_select_start.c).
uint8 FileSelectHost_StartLines(void);

// Puts the cursor on a line of that page. 0 when the page has no such line now.
int FileSelectHost_PointAtStart(int line);

// Called by GameHook_ModuleFrameEnd. The question before a file is erased opens on its second line, which
// keeps the file. So does the question before a copy replaces a file that holds a game.
void FileSelectHost_FrameEnd(void);

// select_file.c NameFile_DoTheNaming, every frame, with the Latin grid it reads: the set's own or the US one.
void GameHook_NameFileNoteGrid(const int8 *grid);

// The pad input of the next frame with a press from the host added, once, and without what may not answer
// yet (file_select_input.c). Called by the main loop and by WasmDevRunFrame.
int FileSelectHost_Input(int inputs);
