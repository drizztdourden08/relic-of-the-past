/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"

// ─── The Overworld Map In A Wide View ───
//
// The overworld map is one mode 7 picture with two ways in. MENU_SUB_WORLD_MAP is the map the player
// opens, MENU_SUB_FLUTE_MAP is the flute's map of landing spots. Both walk overworld_map_state through
// the same steps (fade out, load the tilemap, load the marker graphics, brighten, take input, restore)
// and both place their markers with WorldMap_CalculateOamCoordinates, in coordinates of the original
// 256 pixel frame.
//
// A wide view gives the map a fixed budget on each side, and the renderer then draws a sprite at its
// original x plus the left budget. So a marker needs no correction of its own: it lands on the spot of
// the picture it was computed for, however wide the view is.
//
// That holds only while the frame is sized as the map. A map frame sized as the outdoor scene behind
// it takes its sides from the camera and the area's bounds, and the camera lock moves the sprites by a
// shift that belongs to that scene, so the markers leave their spots by an amount that changes with
// the lock and with where the player stands. GameHook_WorldMapPictureIsUp names the map frames of both
// submodules, so ConfigurePpuSideSpace sizes them alike.

// overworld_map_state from which the player's map is on screen: WorldMap_Brighten and later.
#define WORLD_MAP_STATE_BRIGHTEN 4

// The reach past the frame's side the zoomed-in map has always given its markers under
// kFeatures0_ExtendScreen64.
#define WORLD_MAP_MARKER_REACH 0x48

bool GameHook_WorldMapPictureIsUp(void) {
  if (main_module_index != MODULE_MENU)
    return false;
  if (submodule_index == MENU_SUB_WORLD_MAP)
    return overworld_map_state >= WORLD_MAP_STATE_BRIGHTEN;
  // The flute's map sets background mode 7 when its fade out ends and gives it up when
  // WorldMap_RestoreGraphics finishes, so the mode names the frames the picture is up. The states after
  // that load and fade in the landing screen, which is an outdoor scene again.
  return submodule_index == MENU_SUB_FLUTE_MAP && BGMODE_copy == 7;
}

// The zoomed-in map is larger than the frame, so part of it sits in the side space of a wide view. The
// game drops a marker more than 72 pixels past the frame's edge, and a view that shows more than that
// would lose the prize markers of the far columns. The limit follows the side budget when the budget
// is the larger of the two. A budget of 72 or less, or none, keeps the original 72.
// WorldMap_AddSprite writes the x with OamSetX, which carries the bits above the ninth for a wide view,
// so a marker a full budget past either edge is still placed at its true x.
int GameHook_WorldMapMarkerSideReach(void) {
  int budget = g_oam_wide_budget;
  return budget > WORLD_MAP_MARKER_REACH ? budget : WORLD_MAP_MARKER_REACH;
}
