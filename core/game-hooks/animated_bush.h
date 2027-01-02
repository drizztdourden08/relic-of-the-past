/* @layer core-game-hooks @kind native */
// A bush of the outdoors whose single leaves move. The game's picture is cut into its ten leaves: one in the middle,
// nine around it. A leaf that moves goes one pixel its own way, over the dark line beside it, so the bush keeps its
// outline, its leaves and its colors.
#ifndef GAME_HOOKS_ANIMATED_BUSH_H
#define GAME_HOOKS_ANIMATED_BUSH_H
#include "src/types.h"

enum {
  kBush_WindPoses = 8,
  // Two for each of the four ways the hero can push.
  kBush_TouchPoses = 8,
  kBush_Poses = kBush_WindPoses + kBush_TouchPoses,
  kBush_Quarters = 4,
  kBush_Families = 2,
  kBush_Still = -1,
};

// The bush's picture: one tile word for each of its four quarters.
typedef struct BushArt {
  const uint16 *pictures;
  uint16 words[kBush_Quarters];
} BushArt;

int BushQuarter(uint16 word);
// The pose of the bush at (x, y), in tiles, with the hero at (-dx, -dy) from its middle, or kBush_Still.
int BushPose(int x, int y, int dx, int dy, int direction, int tick);
// The pose of a bush that is pushed the way of |direction|, in one of its two halves.
int BushTouchPose(int direction, int half);
bool BushPoseMoves(int pose, int quarter);
// The art of the bush on the ground that |word| is a quarter of.
BushArt BushGroundArt(const uint16 *pictures, uint16 word);
void BushPixels(const BushArt *art, int quarter, int pose, uint8 *out);
#endif
