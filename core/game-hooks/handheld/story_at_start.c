/* @layer core-game-hooks @kind native */
// A new game begins with the legend, told by the scenes the original shows when its title is left alone.
//
// The file was loaded into WRAM when the scenes start, and they run over it. So their end does not lead to
// the title but loads the file again, and the game begins as it would have without them. A game is new as
// long as nobody has left the bed: from then on a flag of the story is set and saved with the file.
#include "story.h"

#include "game_hooks_internal.h"
#include "handheld.h"
#include "src/attract.h"
#include "src/ending.h"
#include "src/features.h"
#include "src/load_gfx.h"
#include "src/messaging.h"
#include "src/overworld.h"

enum {
  kStoryModule = 20,
  kStoryFirstStep = 1,  // step 0 fades the title away
  kLeftTheBed = 0x10,   // of sram_progress_flags
  kFileBytes = 0x500,
  kMusicFades = 0xf1,
};

// A recorded byte behind the options, so a save state made in the middle of the legend goes on with it.
enum { kRam_Story = kRam_HandheldEnd - 5 };
_Static_assert(kRam_Handheld + kHandheld_Count <= kRam_Story, "the options run into the byte of the story");

enum { kStory_None = 0,
       kStory_Runs = 1,
       kStory_WasTold = 2 };

static bool IsNewGame(void) {
  return sram_progress_indicator == 0 && !(sram_progress_flags & kLeftTheBed);
}

bool StoryAtStart_Begins(void) {
  uint8 state = g_ram[kRam_Story];
  if (state != kStory_None) g_ram[kRam_Story] = kStory_None;
  if (state == kStory_WasTold || !Handheld(kHandheld_StoryAtStart) || !IsNewGame()) return false;
  g_ram[kRam_Story] = kStory_Runs;
  EnableForceBlank();
  Intro_InitializeMemory_darken();
  attract_sequence = 0;
  attract_state = kStoryFirstStep;
  main_module_index = kStoryModule;
  submodule_index = 0;
  return true;
}

bool StoryAtStart_Runs(void) {
  return g_ram[kRam_Story] == kStory_Runs;
}

bool StoryAtStart_Ends(void) {
  if (!StoryAtStart_Runs()) return false;
  Death_Func31();
  subsubmodule_index = 0;
  music_control = kMusicFades;
  WORD(g_ram[0]) = ((srm_var1 >> 1) - 1) * kFileBytes;
  CopySaveToWRAM();
  g_ram[kRam_Story] = kStory_WasTold;
  return true;
}
