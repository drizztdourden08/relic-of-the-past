/* @layer core-game-hooks @kind native */
#include "riddle_rewards.h"

#include "handheld.h"
#include "riddle_file.h"
#include "riddle_lines.h"
#include "seed_riddles.h"
#include "src/variables.h"
#include "sword_technique.h"

enum { kLastRupees = 300 };

void RiddleReward_Solved(void) {
  int solved = RiddleFile_Current();
  RiddleFile_SetCurrent(solved + 1);
  RiddleFile_SetBasket(kBasket_Empty);
  SeedRiddles_Give(solved);
}

bool RiddleReward_IsTechnique(void) {
  return Handheld(kHandheld_SwordTechnique) != kTechnique_Off && SeedRiddles_LastTeaches();
}

int RiddleReward_LastLine(void) {
  return SeedRiddles_InPlay() ? kRiddleLine_LastPlain : kRiddleLine_LastRupees;
}

void RiddleReward_Last(void) {
  if (RiddleReward_IsTechnique())
    SwordTechnique_Learn();
  else if (!SeedRiddles_InPlay())
    link_rupees_goal += kLastRupees;
}
