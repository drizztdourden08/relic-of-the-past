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

// Called by GameHook_ModuleFrameEnd. The question before a file is erased opens on its second line, which
// keeps the file. So does the question before a copy replaces a file that holds a game.
void FileSelectHost_FrameEnd(void);

// select_file.c NameFile_DoTheNaming, every frame, with the Latin grid it reads: the set's own or the US one.
void GameHook_NameFileNoteGrid(const int8 *grid);

// The pad input of the next frame with a press from the host added, once (emscripten_main.c).
int FileSelectHost_Input(int inputs);
