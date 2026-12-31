/* @layer core-game-hooks @kind native */
// What the lumberjack's riddles give. Each gift has one place here, so that a seed can put
// something else there.
#ifndef RIDDLE_REWARDS_H
#define RIDDLE_REWARDS_H

#include "src/types.h"

/** A riddle was answered: the basket is emptied and the next riddle is up. */
void RiddleReward_Solved(void);

/** True when he teaches the sword technique for the last answer, false when he pays in Rupees. */
bool RiddleReward_IsTechnique(void);

/** The gift for the last answer. */
void RiddleReward_Last(void);

#endif  // RIDDLE_REWARDS_H
