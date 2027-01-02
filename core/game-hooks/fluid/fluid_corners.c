/* @layer core-game-hooks @kind native */
// Two corners where the picture would show land across a closed border that no side of the area touches.
#include "../game_hooks_internal.h"
#include "fluid_corners.h"

enum { kFeetX = 8,
       kFeetY = 12,
       kRestBottom = 121,
       kBaseWidth = 256,
       kBaseHeight = 224 };

// The desert touches the grove diagonally. Both side neighbours of the
// grove are open, so checking those sides alone cannot see this corner.
static void KeepFromDesertCorner(int *x, int *y, FluidCornerView view) {
  const int wide = view.wide, tall = view.tall, below = view.below;
  const bool gliding = view.gliding;
  if (savegame_is_darkworld) return;
  const int desert = 0x30, grove = 0x2a, north_path = 0x28;
  const int area = Fluid_AreaNow();
  if (area != desert && area != grove && area != north_path) return;
  const FluidRect land = Fluid_AreaRect(desert);
  if (area == grove) {
    const int overlap_x = land.x + land.w - (*x - wide);
    const int overlap_y = *y + kBaseHeight + below - land.y;
    if (overlap_x <= 0 || overlap_y <= 0) return;
    if (gliding) {
      // A straight step between views on opposite sides of the corner could
      // cut across the desert. Stay on the previous side until we clear it.
      if (view.from_x - wide >= land.x + land.w) {
        *x += overlap_x;
        return;
      }
      if (view.from_y + kBaseHeight + below <= land.y) {
        *y -= overlap_y;
        return;
      }
    }
    // Moving both axes by the smaller overlap slides continuously around
    // the corner, including when the two overlaps exchange order.
    const int step = IntMin(overlap_x, overlap_y);
    *x += step;
    *y -= step;
    // Arrive at the next side's limit on foot. This matters at the narrow
    // western grove trail, where the terrace immediately enforces its west wall.
    if (!gliding) {
      const int east_of_desert = IntMax(0, (int)link_x_coord + kFeetX - (land.x + land.w));
      const int north_of_desert = IntMax(0, land.y - ((int)link_y_coord + kFeetY));
      *x = IntMax(*x, land.x + land.w + wide - north_of_desert);
      *y = IntMin(*y, land.y - kBaseHeight - below + east_of_desert);
    }
    return;
  }
  // Only the trail at map8 columns 2 through 8 joins the north path to
  // the desert. The permitted view tapers across the shoulder of the trail.
  const int trail_end = land.x + 9 * 8;
  const int away = IntMax(0, (int)link_x_coord + kFeetX - trail_end);
  const int allowance = IntMax(0, kRestBottom + kFluid_FeetY + IntMax(tall, below) - away);
  if (area == north_path) *y = IntMin(*y, land.y - kBaseHeight - below + allowance);
  else *y = IntMax(*y, land.y + tall - allowance);
}

// The pond's east and south paths both open, but the east path's southern
// wall hides the castle beyond their shared corner. Start following that
// wall as soon as the viewport reaches it, before Link enters the east path.
static void KeepFromCastleCorner(int *x, int *y, FluidCornerView view) {
  const int wide = view.wide, below = view.below;
  const bool gliding = view.gliding;
  if (Fluid_AreaNow() != 0x12) return;
  const FluidRect pond = Fluid_AreaRect(0x12);
  const int east = pond.x + pond.w, south = pond.y + pond.h;
  if (Fluid_BorderIsOpen(Fluid_AreaAt(east, south - 1), Fluid_AreaAt(east, south))) return;
  const int max_x = east - kBaseWidth - wide, max_y = south - kBaseHeight - below;
  const int across = *x - max_x, down = *y - max_y;
  if (across <= 0 || down <= 0) return;
  if (gliding && view.from_x <= max_x) {
    *x = max_x;
    return;
  }
  if (gliding && view.from_y <= max_y) {
    *y = max_y;
    return;
  }
  // Taper the movement on the free axis. By the time Link crosses into
  // the east path, the camera already tracks X at his walking speed.
  *x -= IntMin(across, IntMax(0, 2 * down - across));
  *y -= IntMin(down, IntMax(0, 2 * across - down));
}

void Fluid_KeepFromCorners(int *x, int *y, FluidCornerView view) {
  KeepFromDesertCorner(x, y, view);
  KeepFromCastleCorner(x, y, view);
}
