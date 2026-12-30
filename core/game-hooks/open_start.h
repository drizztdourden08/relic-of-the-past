/* @layer core-game-hooks @kind native */
// A new file that begins after the rescue (open_start.c).
#ifndef OPEN_START_H
#define OPEN_START_H

#include "src/types.h"

// |block| is the save block of the new file from its offset 0x340.
void OpenStart_NewFile(uint8 *block);

// The story stage once the man in the secret passage has given his item. |vendored| is the stage the
// game sets there, which would bring the rain and the guards back in a file that is past them.
uint8 GameHook_StageAfterPassage(uint8 vendored);

// The starting point he sets, |vendored|, or the one the file has when it is past the rescue.
uint8 GameHook_StartAfterPassage(uint8 vendored);

// Whether the ornament behind the throne gives way. The vendored game asks for the princess behind
// Link, |with_her|; in a seed it also gives way without her once she is safe, because the way behind
// it can hold what he needs. Before the rescue it stays firm, or the first key of the castle could be
// spent in the sewers and her cell would stay shut.
bool GameHook_MantleMoves(bool with_her);

// The starting point pushing it sets, |vendored|, or the one the file has when he is there alone.
uint8 GameHook_StartAtMantle(uint8 vendored);

#endif  // OPEN_START_H
