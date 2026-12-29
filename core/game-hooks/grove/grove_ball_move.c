/* @layer core-game-hooks @kind native */
// How the ball rolls: straight on, off the trees and the stump, and off the animals that stand in the
// gaps between the trees like goalkeepers.
#include "grove_internal.h"

enum {
  kBallRadius = 6,
  kTreeRadius = 32,     // round its crown and its roots, which lie this far above and below its middle
  kCrownUp = 14,
  kRootsDown = 8,
  kStumpX = 240,
  kStumpY = 243,
  kStumpRadius = 13,
  kKeeperDepth = 9,     // how far inside its gap an animal stands
  kKeeperPace = 9,      // of 256 parts of the gap, a frame
  kKeeperFrom = 98,
  kKeeperTo = 156,
  kSlowAt = 192,        // below 3/4 px a frame the ball is tired: it blinks, and runs out if nobody hits it
  kStillFrames = 150,
  kHopFrames = 24,
  kTurn = 128,          // how far off the true angle a bounce goes at most, half of it to each side
  kTurnStump = 512,     // the stump stands across from a tree, so it turns the ball more
  kLoss = 28,           // a bounce costs one part in this
  kGrassShift = 10,     // rolling costs one part in 1024, and 1/256 px every so many frames
  kGrassRest = 2,
};

// Turns the ball around at a surface whose direction outwards is (nx, ny), a little off the true angle,
// so that it never runs the same way for ever.
static void Bounce(GroveBall *b, int nx, int ny, int turn) {
  int along = (b->dir_x * nx + b->dir_y * ny) / kGrove_One;
  if (along < 0) {
    b->dir_x -= 2 * along * nx / kGrove_One;
    b->dir_y -= 2 * along * ny / kGrove_One;
  }
  int off = Grove_Random() * turn / 256 - turn / 2;
  Grove_Unit(b->dir_x - b->dir_y * off / kGrove_One, b->dir_y + b->dir_x * off / kGrove_One, &b->dir_x, &b->dir_y);
  b->speed -= b->speed / kLoss;
  b->z_vel = 6;
}

// Whether the ball touches the round thing at (cx, cy); then it is set beside it and turned around.
static bool OffRound(GroveBall *b, int cx, int cy, int radius, int turn) {
  int dx = (b->x >> 8) - cx, dy = (b->y >> 8) - cy, reach = radius + kBallRadius;
  if (dx * dx + dy * dy >= reach * reach) return false;
  int16 nx, ny;
  Grove_Unit(dx, dy, &nx, &ny);
  b->x = cx * 256 + nx * (reach + 1) / 4;
  b->y = cy * 256 + ny * (reach + 1) / 4;
  Bounce(b, nx, ny, turn);
  return true;
}

static bool OffTree(GroveBall *b, int i) {
  int middle = kGroveTree[i].y, y = b->y >> 8;
  y = y < middle - kCrownUp ? middle - kCrownUp : y > middle + kRootsDown ? middle + kRootsDown
                                                                          : y;
  return OffRound(b, kGroveTree[i].x, y, kTreeRadius, kTurn);
}

static void OffKeepers(GroveBall *b) {
  for (int i = 0; i < kGrove_Trees; i++) {
    int short_by = kKeeperDepth + kBallRadius - Grove_Inside(i, b->x >> 8, b->y >> 8);
    if (short_by <= 0) continue;
    b->x += short_by * kGroveNormal[i].x / 4;
    b->y += short_by * kGroveNormal[i].y / 4;
    Bounce(b, kGroveNormal[i].x, kGroveNormal[i].y, kTurn);
    b->hop[i] = kHopFrames;
    sound_effect_2 = 0x32;
  }
}

GrovePoint GroveBall_KeeperSpot(int gap) {
  const GrovePoint *a = &kGroveTree[gap], *b = &kGroveTree[(gap + 1) % kGrove_Trees], *n = &kGroveNormal[gap];
  int t = g_grove->ball.keeper[gap];
  return (GrovePoint){(int16)(a->x + (b->x - a->x) * t / 256 + n->x * kKeeperDepth / kGrove_One / 2),
                      (int16)(a->y + (b->y - a->y) * t / 256 + n->y * kKeeperDepth / kGrove_One / 2)};
}

// The animals run along their gaps to where the ball would come through.
void GroveBall_Keepers(void) {
  GroveBall *b = &g_grove->ball;
  for (int i = 0; i < kGrove_Trees; i++) {
    const GrovePoint *a = &kGroveTree[i], *c = &kGroveTree[(i + 1) % kGrove_Trees];
    int wx = c->x - a->x, wy = c->y - a->y, target = 128;
    if (g_grove->phase == kGrove_Play) {
      target = (((b->x >> 8) - a->x) * wx + ((b->y >> 8) - a->y) * wy) * 256 / (wx * wx + wy * wy);
      target = target < kKeeperFrom ? kKeeperFrom : target > kKeeperTo ? kKeeperTo
                                                                       : target;
    }
    int step = target - b->keeper[i];
    b->keeper[i] += step > kKeeperPace ? kKeeperPace : step < -kKeeperPace ? -kKeeperPace
                                                                           : step;
    if (b->hop[i]) b->hop[i]--;
    if (b->shake[i]) b->shake[i]--;
  }
}

void GroveBall_Roll(void) {
  GroveBall *b = &g_grove->ball;
  if (b->cool) b->cool--;
  b->x += b->dir_x * b->speed / kGrove_One;
  b->y += b->dir_y * b->speed / kGrove_One;
  b->speed -= (b->speed >> kGrassShift) + (frame_counter % kGrassRest == 0);
  b->spin += b->speed >> 6;
  b->z_vel -= 1;
  int z = b->z + (b->z_vel >> 2);
  b->z = z > 0 ? (uint8)z : 0;
  if (z <= 0) b->z_vel = b->z_vel < -4 ? (int8)(-b->z_vel / 2) : 0;
  OffKeepers(b);
  if (OffRound(b, kStumpX, kStumpY, kStumpRadius, kTurnStump)) {
    g_grove->note = 20;
    sound_effect_2 = 0x32;
  }
  for (int i = 0; i < kGrove_Trees; i++)
    if (OffTree(b, i)) GroveBall_TreeHit(i);
  if (b->speed < 0) b->speed = 0;
  if (b->speed < kSlowAt && ++b->still > kStillFrames) GroveBall_Lose();
}
