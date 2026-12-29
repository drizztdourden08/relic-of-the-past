/* @layer core-game-hooks @kind native */
// Whole number helpers of the two games in the clearing: a random stream of the round's own, unit
// directions, and where Link stands.
#include "grove_internal.h"

// The stream is part of the round's state, so a loaded state plays on with the same numbers.
uint8 Grove_Random(void) {
  uint16 r = g_grove->rng ? g_grove->rng : 0xace1;
  r ^= r << 7;
  r ^= r >> 9;
  r ^= r << 8;
  g_grove->rng = r;
  return (uint8)(r >> 4);
}

int Grove_Root(int v) {
  int r = 0;
  for (int bit = 1 << 14; bit != 0; bit >>= 1)
    if ((r + bit) * (r + bit) <= v) r += bit;
  return r;
}

// The direction of (x, y) with a length of kGrove_One; straight down when it has none.
void Grove_Unit(int x, int y, int16 *out_x, int16 *out_y) {
  while (x > 8191 || x < -8191 || y > 8191 || y < -8191) x /= 2, y /= 2;
  int length = Grove_Root(x * x + y * y);
  *out_x = length ? (int16)(x * kGrove_One / length) : 0;
  *out_y = length ? (int16)(y * kGrove_One / length) : kGrove_One;
}

// The middle of Link's body, in pixels from the corner of the area.
int Grove_LinkX(void) { return (int16)(link_x_coord - kGrove_OriginX) + kGrove_FootX; }
int Grove_LinkY(void) { return (int16)(link_y_coord - kGrove_OriginY) + kGrove_FootY; }
