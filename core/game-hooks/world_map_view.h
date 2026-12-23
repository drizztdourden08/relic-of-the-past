/* @layer core-game-hooks @kind native */
// The overworld map's view surface: which frames show the map picture, how far past the original
// frame its markers may sit, and what the space beside the picture holds. game_hooks.h includes it, so
// the vendored callers in zelda_rtl.c and messaging.c can ask.
#ifndef GAME_HOOKS_WORLD_MAP_VIEW_H
#define GAME_HOOKS_WORLD_MAP_VIEW_H

#include "src/types.h"

struct Ppu;

// True when the flute's map takes the map's fixed frame, under kFeatures0_WidescreenVisualFixes. Its
// markers then need no shift. Off, the flute's map keeps the outdoor frame and the shifted markers.
bool GameHook_FluteMapHoldsMapFrame(void);

// True on the frames the overworld map picture is what the screen shows, for either way of opening it:
// the player's own map from the state that brightens it, and the flute's map while the picture's
// background mode stands. ConfigurePpuSideSpace gives those frames the map's fixed side budget. Every
// other frame, the flute's included once its picture is gone, keeps the geometry of the scene behind.
bool GameHook_WorldMapPictureIsUp(void);

// How many pixels past the original frame's left or right edge a marker of the zoomed-in map may sit
// before it is dropped: the 72 the game has always allowed, or the wide view's side budget when that is
// larger and kFeatures0_WidescreenVisualFixes is on. WorldMap_CalculateOamCoordinates asks only under kFeatures0_ExtendScreen64.
int GameHook_WorldMapMarkerSideReach(void);

// Called by ZeldaDrawPpuFrame on every frame, before the lines are drawn. While the map's tilemap is
// loaded, kFeatures0_WidescreenVisualFixes is on and a wide view is configured, the plane beside the
// picture holds the map's own cloud columns and repeats sideways, so both sides of a wide view show
// cloud. On every other frame the plane ends at its edge as the game set it, and a map frame that
// still carries cloud columns gets the game's filler tile back.
void GameHook_WorldMapSidePlane(struct Ppu *ppu);

#endif  // GAME_HOOKS_WORLD_MAP_VIEW_H
