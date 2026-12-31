/* @layer core-game-hooks @kind native */
// An item in the hands of a Great Fairy floats up and down. The handheld lifts it by four dots and adds a
// swing of eight, one round in 128 frames (ROM 0x080df69c, sine table 0x08173f38).
#include "looks.h"
#include "handheld.h"

#include "src/variables.h"

enum { kCells = 4,
       kLift = 4,
       kQuarter = 32,
       kHalf = 64 };

static const uint8 kSwing[kQuarter + 1] = {
  0,
  0,
  0,
  1,
  1,
  1,
  2,
  2,
  3,
  3,
  3,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  6,
  6,
  6,
  6,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  7,
  8,
};

static int Swing(void) {
  int step = frame_counter % kHalf;
  int height = kSwing[step <= kQuarter ? step : kHalf - step];
  return frame_counter & kHalf ? -height : height;
}

const DrawMultipleData *GameHook_FountainFloats(const DrawMultipleData *cells) {
  static DrawMultipleData floating[kCells];
  if (!Handheld(kHandheld_FountainItemsBob)) return cells;
  for (int i = 0; i < kCells; i++) {
    floating[i] = cells[i];
    floating[i].y += Swing() - kLift;
  }
  return floating;
}
