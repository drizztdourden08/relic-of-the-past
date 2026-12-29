/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"

#include "src/variables.h"

enum { kCellsPerLayer = 4096,
       kPriority = 0x2000 };
enum { kModeWater = 4,
       kModeLowerStorey = 6 };

static bool TileHasVisiblePixels(uint16 map_word) {
  int tile = map_word & 0x3ff;
  const uint8 *gfx = GbaAlttpRoomTile(tile);
  for (int i = 0; i < 32; i++) {
    if (gfx[i])
      return true;
  }
  return false;
}

/**
 * Stack the cartridge's three layers onto the engine's two.
 *
 * The cartridge draws a floor, a middle layer and a top layer whose visible tiles cover the
 * player. What the middle layer is decides the stacking, and the room header says which:
 *
 * - Most rooms leave it empty, so the top layer takes the upper map with its priority bit. The
 *   ceiling and the outer wall stand on both layers and cover the player from the lower map as
 *   well, because a scroll from a room of another kind shows the upper one late.
 * - A water room (mode 4) uses it for the half-transparent surface, which the engine's
 *   translucent mode renders from the upper map; the top layer folds into the floor with its
 *   priority, so the player goes under the outer wall when he leaves.
 * - A room with a lower storey (mode 6) uses it for the floor seen through the gaps of the
 *   upper one. The engine shows the upper map behind the lower one in that mode, so the
 *   middle layer goes there alone and the top layer folds into the floor with its priority.
 * - A dark room uses it for the black mask with the lamp's cone cut out, in front of
 *   everything, so it takes the upper map with priority and the top layer folds down too.
 *
 * Folding the top layer into the floor loses nothing where both hold the same tile, which is
 * every folded cell of the lower-storey room and all but 40 of the dark room's.
 */
void GbaAlttpFoldLayers(const uint8 *header, const uint16 *bottom, const uint16 *middle, const uint16 *top) {
  int mode = header ? header[0] >> 5 : 0;
  bool dark_mask = GbaAlttp_IsDarkMaskRoom();
  bool middle_alone = mode == kModeWater || mode == kModeLowerStorey || dark_mask;
  uint16 middle_bits = dark_mask ? kPriority : 0;
  for (int i = 0; i < kCellsPerLayer; i++) {
    bool top_visible = TileHasVisiblePixels(top[i]);
    uint16 covering = (uint16)(top[i] | kPriority);
    if (middle_alone) {
      dung_bg2[i] = top_visible ? covering : bottom[i];
      dung_bg1[i] = (uint16)(middle[i] | middle_bits);
    } else {
      dung_bg2[i] = top_visible && top[i] == bottom[i] ? covering : bottom[i];
      dung_bg1[i] = top_visible ? covering : middle[i];
    }
  }
}
