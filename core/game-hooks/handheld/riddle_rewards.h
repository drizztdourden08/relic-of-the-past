/* @layer core-game-hooks @kind native */
// What the lumberjack's riddles give. Each gift has one place here, so that a seed can put
// something else there.
#ifndef RIDDLE_REWARDS_H
#define RIDDLE_REWARDS_H

#include "src/types.h"

/**
 * A riddle was answered: the basket is emptied and the next riddle is up. In a seed Link then holds up
 * what the seed put behind it, and the talk waits until he is done.
 */
void RiddleReward_Solved(void);

/** True when he teaches the sword technique for the last answer, false when he pays in Rupees. */
bool RiddleReward_IsTechnique(void);

/** The last line of a file on which he teaches nothing: with the Rupees, or without them in a seed. */
int RiddleReward_LastLine(void);

/** The gift for the last answer. */
void RiddleReward_Last(void);

#endif  // RIDDLE_REWARDS_H
