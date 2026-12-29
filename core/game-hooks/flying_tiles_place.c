/* @layer core-game-hooks @kind native */
// The place of a flying tile design in its room (flying_tiles.h).
//
// The floor is 20 by 18 small tiles in every one of these rooms. A wide layout has that size, so it fills
// the room and stands exactly in the middle. Pots, blocks and statues on the floor stay: a few of its
// tiles are left out there. A room with less free floor (spikes, a cut corner) has too many of them in the
// way, and the small layout goes to the middle of what is free.
#include "game_hooks_internal.h"
#include "flying_tiles.h"

enum { kBlockedShare = 10 };

static int BlockedCells(int k, const FlyingTileLayout *layout, int x, int y, int *drawn) {
  int blocked = 0;
  *drawn = 0;
  for (int i = 0; i < layout->width * layout->height; i++) {
    if (layout->cells[i] == 0)
      continue;
    ++*drawn;
    blocked += !FlyingTiles_IsFloor(k, x + i % layout->width, y + i / layout->width);
  }
  return blocked;
}

static int BlockedFloor(int k, const FlyingTileLayout *layout, int x, int y) {
  int blocked = 0;
  for (int i = 0; i < layout->width * layout->height; i++)
    blocked += !FlyingTiles_IsFloor(k, x + i % layout->width, y + i / layout->width);
  return blocked;
}

static int FromMiddle(const FlyingTileLayout *layout, int x, int y) {
  int dx = abs(2 * x + layout->width - 2 * kFloorLeft - kFloorWide);
  int dy = abs(2 * y + layout->height - 2 * kFloorTop - kFloorTall);
  return dx + dy;
}

bool FlyingTiles_FindPlace(int k, const FlyingTileLayout *layout, FlyingTilePlace *place) {
  int best = INT32_MAX;
  for (int y = kFloorTop; y <= kFloorTop + kFloorTall - layout->height; y++) {
    for (int x = kFloorLeft; x <= kFloorLeft + kFloorWide - layout->width; x++) {
      int score = BlockedFloor(k, layout, x, y) * 64 + FromMiddle(layout, x, y);
      if (score >= best)
        continue;
      best = score;
      *place = (FlyingTilePlace){ (uint8)x, (uint8)y };
    }
  }
  if (best == INT32_MAX)
    return false;
  int drawn, blocked = BlockedCells(k, layout, place->x, place->y, &drawn);
  return blocked * kBlockedShare <= drawn;
}
