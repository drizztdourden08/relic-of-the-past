/* @layer core-game-hooks @kind native */
// The spin attack also cuts the tile Link stands on. The handheld does it once a turn, on the fifth
// step (ROM 0x0809cdde), through the same routine as the tiles around him. A bought turn passes the
// fifth step again.
#include "tool_reach.h"

#include "src/player.h"
#include "src/tile_detect.h"
#include "src/variables.h"

enum { kUnderLinkStep = 5,
       kFeetX = 8,
       kFeetY = 20 };

void GameHook_SpinCutsUnder(void) {
  if (step_counter_for_spin_attack != kUnderLinkStep || !Handheld(kHandheld_SpinCutsUnderLink))
    return;
  tiledetect_pit_tile = 0;
  TileDetect_ResetState();
  uint16 x = (link_x_coord + kFeetX) & tilemap_location_calc_mask;
  uint16 y = (link_y_coord + kFeetY) & tilemap_location_calc_mask;
  TileBehavior_HandleItemAndExecute(x >> 3, y);
}
