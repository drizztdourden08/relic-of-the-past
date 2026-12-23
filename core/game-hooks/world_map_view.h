/* @layer core-game-hooks @kind native */
// The overworld map's view surface: which frames show the map picture, and how far past the original
// frame its markers may sit. game_hooks.h includes it, so the vendored callers in zelda_rtl.c and
// messaging.c can ask.
#ifndef GAME_HOOKS_WORLD_MAP_VIEW_H
#define GAME_HOOKS_WORLD_MAP_VIEW_H

#include "src/types.h"

// True on the frames the overworld map picture is what the screen shows, for either way of opening it:
// the player's own map from the state that brightens it, and the flute's map while the picture's
// background mode stands. ConfigurePpuSideSpace gives those frames the map's fixed side budget. Every
// other frame, the flute's included once its picture is gone, keeps the geometry of the scene behind.
bool GameHook_WorldMapPictureIsUp(void);

// How many pixels past the original frame's left or right edge a marker of the zoomed-in map may sit
// before it is dropped: the 72 the game has always allowed, or the wide view's side budget when that is
// larger. WorldMap_CalculateOamCoordinates asks only under kFeatures0_ExtendScreen64.
int GameHook_WorldMapMarkerSideReach(void);

#endif  // GAME_HOOKS_WORLD_MAP_VIEW_H
