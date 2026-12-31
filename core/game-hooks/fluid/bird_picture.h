/* @layer core-game-hooks @kind native */
// The duck of the flight in more poses than the game has: its three wing pictures, leaned up or down, with the head
// to the side, towards the viewer or away from him.
#ifndef GAME_HOOKS_FLUID_BIRD_PICTURE_H
#define GAME_HOOKS_FLUID_BIRD_PICTURE_H

#include "src/types.h"

enum {
  kBirdPicture_Side = 24,
  kBirdPicture_Edge = 4,  // the game's own picture lies this far inside
  kBirdPicture_MostLean = 2,
};

enum { kBirdLook_Side,
       kBirdLook_Here,
       kBirdLook_Away };

typedef struct BirdPose {
  uint8 wings;  // 0 up, 1 level, 2 down
  int8 lean;    // below 0 down, above 0 up
  uint8 look;
  bool to_left;
} BirdPose;

// How far a column of the picture goes up for |lean|.
int BirdPicture_Lift(int column, int lean);
// Color numbers of the duck's own row, 0 for clear. The sheet is the one the game keeps in WRAM.
void BirdPicture_Draw(const BirdPose *pose, uint8 pixels[kBirdPicture_Side * kBirdPicture_Side]);

#endif  // GAME_HOOKS_FLUID_BIRD_PICTURE_H
