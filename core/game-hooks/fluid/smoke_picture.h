/* @layer core-game-hooks @kind native */
// One picture of a cloud of smoke, in pixels of the game (smoke.h). It knows nothing of the game.
#ifndef GAME_HOOKS_FLUID_SMOKE_PICTURE_H
#define GAME_HOOKS_FLUID_SMOKE_PICTURE_H

#include "src/types.h"

enum {
  kSmoke_Side = 128,
  // The feet stand here in the picture; below them the dust spreads over the ground.
  kSmoke_FeetX = kSmoke_Side / 2,
  kSmoke_FeetY = kSmoke_Side - 26,
  kSmoke_Colors = 6,  // 0 is clear, 1 the outline, 5 the brightest
};

typedef struct SmokeShape {
  uint8 kind, width, height;
  uint16 seed;
} SmokeShape;

// How many pictures a cloud of this kind has.
int SmokePicture_Steps(int kind);
// Draws picture |step| into |pixels|, kSmoke_Side x kSmoke_Side color numbers.
void SmokePicture_Draw(const SmokeShape *shape, int step, uint8 *pixels);

#endif  // GAME_HOOKS_FLUID_SMOKE_PICTURE_H
