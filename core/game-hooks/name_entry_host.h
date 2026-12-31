/* @layer core-game-hooks @kind native */
// The name entry typed from the host's own keyboard (name_entry_host.c). Included from game_hooks.h.
//
// The game's grid stays as it is and is not used meanwhile: the host asks for a letter, a step or the end,
// and the name words of the file, the box cursor and the picture of the boxes follow here. A word is taken
// only when the active grid holds it, so a name never holds a letter the save cannot store.
// Gate: kFileSelectHost_Gate. Off, every call is refused and nothing is written.
#pragma once
#include "src/types.h"

// Where the next letter goes, 0 to 6. 6 is behind the last box. The game's own cursor stops at 5.
int NameEntryHost_Cursor(void);

// The name entry has just opened: the cursor stands behind the name that is there.
void NameEntryHost_Open(void);

// At the start of NameFile_DoTheNaming: the boxes changed by the host are drawn with this frame's upload.
void NameEntryHost_Draw(void);

// True once after the host asked for the end. The caller adds the button the game ends a name with.
bool NameEntryHost_TakeEnd(void);

// The six name boxes from their words, blank ones too (file_name_prefill.c).
void FileName_DrawBoxes(const uint16 *words);
