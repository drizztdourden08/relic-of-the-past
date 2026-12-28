/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"

// ─── A Screen Change Drawn From Both Areas ───
//
// A scroll to the next area can draw from three sources. The pan of Smooth Transitions builds one map of
// both areas. With the camera lock on and Smooth Transitions off, the view stayed pinned to the area it
// left while the next area's map had already replaced it, so the picture showed the wrong area and then
// ran off its end. With the lock off, the hardware's 512 pixel tilemap was used, which holds no more than
// 128 columns on each side and no rows ahead of the scroll.
//
// The map of both areas is right for all three, so every scroll in a wide or tall view draws from it. Only
// the lock's own movement still depends on the setting: Smooth Transitions pans it along with the scroll,
// and without it the lock changes hands when the scroll lands.

bool GameHook_ScrollShowsBothAreas(void) {
  return (enhanced_features0 & kFeatures0_WidescreenVisualFixes) && (Wide_Active() || Tall_Active())
      && main_module_index == MODULE_OVERWORLD && submodule_index >= 1
      && submodule_index <= OVERWORLD_SUB_SCROLL_LAST;
}

int GameHook_ScrollPanSteps(int steps) {
  if (!(enhanced_features0 & kFeatures0_CameraLockToViewport))
    return 0;
  bool pans = (enhanced_features0 & kFeatures0_SmoothTransitions) || submodule_index > OVERWORLD_SUB_SCROLL_RUNS;
  return pans ? steps : 0;
}
