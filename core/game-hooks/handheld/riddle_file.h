/* @layer core-game-hooks @kind native */
// What a file keeps of the lumberjack's riddles (SRM_RIDDLES and SRM_RIDDLE_BASKET, save_bytes.h).
// Everything reads as zero and nothing is written while the riddles are off.
#ifndef RIDDLE_FILE_H
#define RIDDLE_FILE_H

#include "src/types.h"

enum {
  kRiddle_Count = 10,
  // What the basket holds: nothing given yet, an empty basket, then the catch of each riddle.
  kBasket_None = 0,
  kBasket_Empty = 1,
  kBasket_FirstCatch = 2,
};

/** The riddle that is asked: 0 before the first, kRiddle_Count + 1 once all are solved. */
int RiddleFile_Current(void);
void RiddleFile_SetCurrent(int riddle);

int RiddleFile_Basket(void);
void RiddleFile_SetBasket(int content);

#endif  // RIDDLE_FILE_H
