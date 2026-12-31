/* @layer core-game-hooks @kind native */
// The blue guards of the opening story carry a spear. The handheld makes every guard of these scenes the
// kind with the spear (ROM 0x080b7e02 compares the wrong byte, so the sword is never chosen); the blue of
// the uniform comes from the colors and stays.
#include "looks.h"
#include "handheld.h"

enum { kSprite_SpearGuard = 0x43 };

uint8 GameHook_StoryGuard(uint8 type) {
  return Handheld(kHandheld_SpearsInOpening) ? kSprite_SpearGuard : type;
}
