/* @layer core-game-hooks @kind native */
// The corners the view of the fluid world keeps clear of (fluid_corners.c).
#ifndef FLUID_CORNERS_H
#define FLUID_CORNERS_H

#include "fluid_state.h"

// The columns and rows added around the picture, and where the view stood before this step.
typedef struct FluidCornerView {
  int wide, tall, below;
  bool gliding;
  int from_x, from_y;
} FluidCornerView;

void Fluid_KeepFromCorners(int *x, int *y, FluidCornerView view);

#endif  // FLUID_CORNERS_H
