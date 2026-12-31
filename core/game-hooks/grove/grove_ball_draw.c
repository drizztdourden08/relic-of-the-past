/* @layer core-game-hooks @kind native */
// The clearing of the Light World during the ball game: the father on the stump with the balls he has
// left, the animals in the gaps, the lit trees and the ball.
#include "grove_internal.h"

enum {
  kBlinksBelow = 192,    // kSlowAt of grove_ball_move.c
  kStumpX = 240,
  kFatherFoot = 248,
  kFatherFlags = 0x27,
  kFatherHeadUp = 0xc4,
  kFatherHead = 0xc6,
  kFatherBody = 0xc8,
  kSpareX = 17,
  kLightFlags = 0x3c,    // in front of the leaves
  kLightLarge = 0xaa,
  kLightSmall = 0x80,
  kAnimalFlags = 0x27,
  kBirdFlags = 0x29,
  kFlip = 0x40,
};

// The light on the ball goes around as it rolls.
static const uint8 kBallTurns[4] = {0, 0x40, 0xc0, 0x80};

static void DrawFather(void) {
  int beat = g_grove->note ? 2 : frame_counter < 48 ? 2
                                                    : frame_counter >> 7 & 1;
  int hop = g_grove->note ? (g_grove->note >> 2 & 1) * 2 : 0;
  Grove_Figure(hop);
  Grove_Picture(kStumpX, kFatherFoot, hop, kFatherBody, kFatherFlags);
  Grove_Picture(kStumpX, kFatherFoot + 1, hop + (beat == 2 ? 9 : 8 - beat), beat == 2 ? kFatherHeadUp : kFatherHead, kFatherFlags);
}

// Every ball has a colour of its own, so the one in play is not taken for the ones beside him. The first
// of the three is red, then come blue and gold.
static void DrawOneBall(int ball, int x, int foot, int z, uint8 turn) {
  static const uint8 kColors[3] = {0x22, 0x24, 0x2c};
  int color = (kGrove_Trees - ball) % 3;
  uint8 tile = Grove_BallTile(color);
  if (tile) Grove_Picture(x, foot, z, tile, kColors[color] | turn);
}

// The balls he can still throw lie beside him; the one in play is not among them.
static void DrawSpares(void) {
  int spare = g_grove->phase >= kGrove_Ready ? g_grove->lives - 1 : 2;
  Grove_Figure(0);
  if (spare > 0) DrawOneBall(spare, kStumpX - kSpareX, kFatherFoot + 3, 0, 0);
  Grove_Figure(0);
  if (spare > 1) DrawOneBall(spare - 1, kStumpX + kSpareX, kFatherFoot + 3, 0, 0);
}

static void DrawLights(int tree) {
  static const int8 kSpotX[4] = {-14, 13, 0, -2}, kSpotY[4] = {-6, -10, 9, -20};
  static const int8 kInX[kGrove_Trees] = {0, -6, -6, 0, 6, 6}, kInY[kGrove_Trees] = {38, 6, -6, -21, -6, 6};  // toward the middle
  const GroveBall *b = &g_grove->ball;
  bool all = g_grove->phase == kGrove_Won;
  Grove_Figure(0);
  int sway = b->shake[tree] ? (b->shake[tree] & 2) - 1 : 0;
  for (int i = 0; i < 4; i++) {
    int beat = (frame_counter + i * 16 + tree * 5) & 63;
    int x = kGroveTree[tree].x + kInX[tree] + kSpotX[i] + sway * 2, y = kGroveTree[tree].y + kInY[tree] + kSpotY[i];
    if (all ? frame_counter & 4 : beat < 40) Grove_Picture(x, y + 8, 0, kLightLarge, kLightFlags);
    else Grove_Small(x, y, 0, kLightSmall, kLightFlags);
  }
}

static int HopHeight(int i) {
  int t = g_grove->ball.hop[i];
  return t * (24 - t) / 12;
}

static void DrawOstrich(int x, int y, int z, bool left) {
  int flip = left ? 0 : kFlip, near = left ? -4 : 4;
  static const uint8 kLegs[4] = {0xa3, 0xa0, 0xa3, 0x83};
  uint8 legs = z ? kLegs[1] : kLegs[frame_counter >> 4 & 3];
  Grove_Picture(x + near, y - 16, z, 0x80, (uint8)(kAnimalFlags | flip));
  Grove_Picture(x - near, y - 16, z, 0x81, (uint8)(kAnimalFlags | flip));
  Grove_Picture(x + near, y, z, legs, (uint8)(kAnimalFlags | flip));
  Grove_Picture(x - near, y, z, (uint8)(legs + 1), (uint8)(kAnimalFlags | flip));
}

// Two rabbits, three birds and the ostrich, one to a gap.
static void DrawAnimal(int gap) {
  GrovePoint s = GroveBall_KeeperSpot(gap);
  int z = HopHeight(gap), y = s.y + 7;
  bool left = s.x > (g_grove->ball.x >> 8);
  int flip = left ? 0 : kFlip;
  Grove_Figure(z);
  Grove_Shadow(s.x, y + 2, true);
  if (gap == 1) DrawOstrich(s.x, y, z, left);
  else if (gap & 1) Grove_Picture(s.x, y, z, z ? (z > 6 ? 0x8a : 0x88) : 0xa6, (uint8)(kAnimalFlags | flip));
  else Grove_Picture(s.x, y, z, z ? (frame_counter & 4 ? 0x8e : 0xac) : 0x86, (uint8)(kBirdFlags | flip));
}

static void DrawBall(void) {
  const GroveBall *b = &g_grove->ball;
  if (g_grove->phase < kGrove_Ready || g_grove->phase > kGrove_Won) return;
  if (g_grove->phase == kGrove_Won && (g_grove->timer & 2)) return;
  int x = b->x >> 8, y = b->y >> 8;
  Grove_Figure(b->z);
  Grove_Shadow(x, y + 7, true);
  // It blinks before it runs out, so the player sees that it needs a hit.
  if (g_grove->phase == kGrove_Play && b->speed < kBlinksBelow && (frame_counter & 6) == 0) return;
  DrawOneBall(g_grove->lives, x, y + 7, b->z, kBallTurns[b->spin >> 5 & 3]);
}

void GroveBall_Draw(void) {
  DrawFather();
  DrawSpares();
  for (int i = 0; i < kGrove_Trees; i++) {
    DrawAnimal(i);
    if (g_grove->ball.lit & (1 << i)) DrawLights(i);
  }
  DrawBall();
}
