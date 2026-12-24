/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"

// ─── World Rows Past The Camera Range ───
//
// The bottom line of the picture samples the camera plus 224. In the special overworld areas the camera
// range ends on a tile boundary, so at the lowest camera that line is the top pixel row of the tile row
// just past the range. Those areas are packed into one map, a 512 px screen each. In 0x180 the range
// ends on a screen boundary, so the row past it belongs to the area packed below and drew as a stray
// line across the foot of the picture. Repeating the last row of the range continues the terrain.
//
// In 0x181 the range ends inside a screen and the row past it is the area's own terrain, so it stays.
// A normal area's range stops two pixels short of the boundary and never shows the row.

enum { kPictureLines = 224,
       kScreenPixels = 512 };

// Called by BuildOverworldWorldTilemap once the area is blitted. |world| is the |w| x |h| tile grid
// whose tile (0,0) sits at the start of the camera range. Gated: off, the grid is left as built.
void GameHook_WorldRowsPastCameraRange(uint16 *world, int w, int h) {
  if (!(enhanced_features0 & kFeatures0_WidescreenVisualFixes))
    return;
  int foot = (int)ow_scroll_vars0.yend - (int)ow_scroll_vars0.ystart + kPictureLines;
  if (foot <= 0 || foot % kScreenPixels != 0)
    return;
  int first = foot >> 3;
  for (int row = first; row < h; row++)
    memcpy(world + (size_t)row * w, world + (size_t)(first - 1) * w, (size_t)w * sizeof(uint16));
}
