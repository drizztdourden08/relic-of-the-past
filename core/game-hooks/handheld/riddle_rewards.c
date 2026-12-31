/* @layer core-game-hooks @kind native */
#include "riddle_rewards.h"

#include "handheld.h"
#include "riddle_file.h"
#include "src/variables.h"
#include "sword_technique.h"

enum { kLastRupees = 300 };

void RiddleReward_Solved(void) {
  RiddleFile_SetCurrent(RiddleFile_Current() + 1);
  RiddleFile_SetBasket(kBasket_Empty);
}

bool RiddleReward_IsTechnique(void) {
  return Handheld(kHandheld_SwordTechnique) != kTechnique_Off;
}

void RiddleReward_Last(void) {
  if (RiddleReward_IsTechnique())
    SwordTechnique_Learn();
  else
    link_rupees_goal += kLastRupees;
}
