/* @layer core-game-hooks @kind native */
// The original game shuts the big door of Agahnim's tower for good once he is beaten. Nothing it holds
// matters by then. In a seed the chests and the enemies with keys inside can hold any item, and the
// logic counts on them after the fight too, so there the door keeps opening.
//
// Gate: kFeatures3_ItemOverrides, armed only while a seed runs. The normal game keeps its lock.
#include "game_hooks_internal.h"
#include "tower_door.h"

bool GameHook_TowerDoorOpens(bool vendored) {
  return vendored || (enhanced_features3 & kFeatures3_ItemOverrides) != 0;
}
