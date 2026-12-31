/* @layer core-game-hooks @kind native */
// The four buttons of the handheld: B is the sword, A the item, R runs, lifts and talks, L opens the map.
//
// So A does what Y does on the original's pad, R what A does and L what X does. The two buttons the
// handheld lacks do nothing. Only in play: the title, the files and the entry of a name keep the
// whole pad, as their screens name its buttons.
#include "handheld.h"
#include "pad.h"
#include "src/variables.h"

enum { kFirstModuleOfPlay = 5,
       kStoryModule = 20,
       kReplaced = kPadIn_A | kPadIn_Y | kPadIn_X | kPadIn_L | kPadIn_R };

static bool IsInPlay(void) {
  return main_module_index >= kFirstModuleOfPlay && main_module_index != kStoryModule;
}

uint16 FewButtons_Pad(uint16 held) {
  if (!Handheld(kHandheld_FewerButtons) || !IsInPlay()) return held;
  uint16 pad = held & ~kReplaced;
  if (held & kPadIn_A) pad |= kPadIn_Y;
  if (held & kPadIn_R) pad |= kPadIn_A;
  if (held & kPadIn_L) pad |= kPadIn_X;
  return pad;
}
