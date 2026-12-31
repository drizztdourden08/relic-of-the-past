/* @layer core-game-hooks @kind native */
// Before the title: alone or together? The game asks in its own text box. "Together" tells the host,
// which opens its page for playing with others; the title goes on either way.
//
// The answer is kept in the last byte the options have in recorded memory. The game clears that memory
// when it starts, so it asks once a start.
//
// The app says whether the question may come: never in a race, since it moves everything after it.
#include "handheld.h"
#include "saving.h"
#include "start_question.h"

#include "calculation.h"
#include "game_hooks_internal.h"
#include "src/ending.h"

#include <emscripten.h>

enum {
  kRam_Asked = kRam_HandheldEnd - 1,
  kAsked_Now = 1,
  kAsked_Done = 2,
  kFirstTitleStep = 2,  // the memory is cleared and the text is loaded
  kChoice_Together = 1,
  kTitleHoldsTiles = 0x80,  // as Intro_SetupScreen sets it: no moving tiles while the title loads
};

_Static_assert(kRam_Handheld + kHandheld_Count <= kRam_Asked, "the options reach the byte of the first question");

bool ChoiceScreen_IsAsking(void) {
  return g_ram[kRam_Asked] == kAsked_Now;
}

static bool MayAsk(void) {
  return !Calculation_IsRunning() && EM_ASM_INT({ return typeof window != 'undefined' && window.__mayAskHowToPlay && window.__mayAskHowToPlay() ? 1 : 0; });
}

bool GameHook_AsksHowToPlay(void) {
  if (!Handheld(kHandheld_ChoiceScreen) || g_ram[kRam_Asked] || submodule_index != kFirstTitleStep)
    return false;
  if (!DialogueLineExists(kSaveMenuLine_Choice) || !MayAsk())
    return false;
  g_ram[kRam_Asked] = kAsked_Now;
  StartQuestion_Open(kSaveMenuLine_Choice);
  return true;
}

bool ChoiceScreen_Answered(void) {
  if (!ChoiceScreen_IsAsking())
    return false;
  g_ram[kRam_Asked] = kAsked_Done;
  if (choice_in_multiselect_box == kChoice_Together && !Calculation_IsRunning())
    EM_ASM({ if (typeof window !== 'undefined' && window.__onPlayTogether) window.__onPlayTogether(); });
  choice_in_multiselect_box = 0;
  main_module_index = MODULE_INTRO;
  submodule_index = kFirstTitleStep - 1;
  subsubmodule_index = 0;
  nmi_disable_core_updates = kTitleHoldsTiles;
  Intro_LoadTextPointersAndPalettes();
  Intro_InitializeMemory_darken();
  return true;
}
