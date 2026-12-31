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
//
// All of it sits behind kFeatures0_WidescreenVisualFixes. With the gate off the flute's map keeps the
// outdoor frame and its shifted markers, and the zoomed-in map keeps the 72 pixel reach.

// overworld_map_state from which the player's map is on screen: WorldMap_Brighten and later.
#define WORLD_MAP_STATE_BRIGHTEN 4

// The reach past the frame's side the zoomed-in map has always given its markers under
// kFeatures0_ExtendScreen64.
#define WORLD_MAP_MARKER_REACH 0x48

bool GameHook_FluteMapHoldsMapFrame(void) {
  return (enhanced_features0 & kFeatures0_WidescreenVisualFixes) != 0;
}

bool GameHook_WorldMapPictureIsUp(void) {
  if (main_module_index != MODULE_MENU)
    return false;
  if (submodule_index == MENU_SUB_WORLD_MAP)
    return overworld_map_state >= WORLD_MAP_STATE_BRIGHTEN;
  // The flute's map sets background mode 7 when its fade out ends and gives it up when
  // WorldMap_RestoreGraphics finishes, so the mode names the frames the picture is up. The states after
  // that load and fade in the landing screen, which is an outdoor scene again.
  return submodule_index == MENU_SUB_FLUTE_MAP && BGMODE_copy == 7 && GameHook_FluteMapHoldsMapFrame();
}

// The zoomed-in map is larger than the frame, so part of it sits in the side space of a wide view. The
// game drops a marker more than 72 pixels past the frame's edge, and a view that shows more than that
// would lose the prize markers of the far columns. The limit follows the side budget when the budget
// is the larger of the two. A budget of 72 or less, or none, keeps the original 72.
// WorldMap_AddSprite writes the x with OamSetX, which carries the bits above the ninth for a wide view,
// so a marker a full budget past either edge is still placed at its true x.
int GameHook_WorldMapMarkerSideReach(void) {
  if (!(enhanced_features0 & kFeatures0_WidescreenVisualFixes))
    return WORLD_MAP_MARKER_REACH;
  int budget = g_oam_wide_budget;
  return budget > WORLD_MAP_MARKER_REACH ? budget : WORLD_MAP_MARKER_REACH;
}

// ─── The Space Beside The Map Picture ───
//
// The map's tilemap is a plane of 128 by 128 cells. WorldMap_FillTilemapWithEF sets every cell to the
// filler tile 0xEF, a flat brown, and the upload lays the 64 by 64 picture in the plane's first columns
// and rows. The plane is drawn as a large field (M7SEL bit 7, which the PPU keeps as m7largeField): a
// position outside it draws nothing.
//
// The original frame never looks past the picture's columns. A wide view does. To the right it reaches
// columns 64 and up, which hold the filler. To the left it reaches positions below zero, which are
// outside the plane and show the backdrop. So the picture stands between an empty side and a brown one.
// The 4x mode 7 path leaves the plane's whole second half undrawn, so there both sides are empty.
//
// The picture's first three and last three columns are cloud from top to bottom, in the light map and
// the dark one alike, since the dark upload replaces only the centre 32 by 32. On the frames this
// correction owns, the 64 filler columns of the picture's rows take copies of those six columns in the
// order 61 62 63 0 1 2, repeated, and the plane repeats sideways instead of ending at its edge. The
// right side then reads the cloud columns directly and the left side reads the same columns from the
// far end of the plane. Rows 64 and up keep the filler.
//
// The frame decides from what it shows, on every drawn frame. The side budget and the gate can change
// while the map is up, a saved state can be loaded with the map open, and the map has several ways
// out. One test per frame covers all of them: a frame that is not a gated map frame draws the plane
// as a large field, which is the value the game runs with everywhere else.

// overworld_map_state from which the picture is in the tilemap: WorldMap_LoadLightWorldMap fills the
// plane and the upload runs in that frame's NMI, so the state after it is the first one drawn with it.
#define WORLD_MAP_STATE_TILEMAP_LOADED 2

#define WORLD_MAP_PLANE_CELLS 128  // cells per row of the mode 7 tilemap
#define WORLD_MAP_PICTURE_CELLS 64  // columns and rows the picture takes
#define WORLD_MAP_FILLER_TILE 0xef  // what WorldMap_FillTilemapWithEF leaves in every other cell

static const uint8 kWorldMapCloudColumns[6] = {61, 62, 63, 0, 1, 2};

// True while the PPU is drawing mode 7 from the map's tilemap, for either submodule. The flute's later
// states and the map's last one run with the scene's own background mode back, so they answer no.
static bool WorldMap_TilemapIsLoaded(const Ppu *ppu) {
  if (main_module_index != MODULE_MENU || ppu->mode != 7)
    return false;
  if (submodule_index != MENU_SUB_WORLD_MAP && submodule_index != MENU_SUB_FLUTE_MAP)
    return false;
  return overworld_map_state >= WORLD_MAP_STATE_TILEMAP_LOADED;
}

// Writes the filler columns of the picture's rows: the cloud columns when |clouds|, else the filler
// tile. Only the low byte of a cell is the tilemap; the high byte is mode 7 character data.
static void WorldMap_WriteSideColumns(Ppu *ppu, bool clouds) {
  for (int row = 0; row < WORLD_MAP_PICTURE_CELLS; row++) {
    uint16_t *cells = &ppu->vram[row * WORLD_MAP_PLANE_CELLS];
    for (int i = 0; i < WORLD_MAP_PLANE_CELLS - WORLD_MAP_PICTURE_CELLS; i++) {
      uint8 tile = clouds ? BYTE(cells[kWorldMapCloudColumns[i % 6]]) : WORLD_MAP_FILLER_TILE;
      BYTE(cells[WORLD_MAP_PICTURE_CELLS + i]) = tile;
    }
  }
}

void GameHook_WorldMapSidePlane(Ppu *ppu) {
  bool loaded = WorldMap_TilemapIsLoaded(ppu);
  bool wanted = loaded && (enhanced_features0 & kFeatures0_WidescreenVisualFixes) && g_zenv.ppu->extraLeftRight != 0;
  ppu->m7largeField = !wanted;
  if (wanted) {
    // Every frame, so the columns come back after a loaded state rewrites the plane.
    WorldMap_WriteSideColumns(ppu, true);
  } else if (loaded && BYTE(ppu->vram[WORLD_MAP_PICTURE_CELLS]) != WORLD_MAP_FILLER_TILE) {
    // The gate or the wide view went away with the map open. No cloud column holds the filler tile,
    // so the first filler cell tells whether the columns were written.
    WorldMap_WriteSideColumns(ppu, false);
  }
}
