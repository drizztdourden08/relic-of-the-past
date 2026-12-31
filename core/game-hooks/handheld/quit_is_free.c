/* @layer core-game-hooks @kind native */
// Quitting does not raise the number behind a file. The original counts a quit like a death.
#include "handheld.h"
#include "saving.h"

#include "game_hooks_internal.h"

enum { kNotFinished = 0xffff };

void GameHook_QuitCounted(bool count_as_death) {
  if (!Handheld(kHandheld_QuitIsFree) || main_module_index != MODULE_SAVE_AND_QUIT)
    return;
  bool was_counted = death_var2 == kNotFinished && (!(enhanced_features1 & kFeatures1_FixDeathCounterOvercount) || count_as_death);
  if (was_counted)
    death_save_counter--;
}
