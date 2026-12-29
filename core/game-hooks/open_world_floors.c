/* @layer core-game-hooks @kind native */
// Pegs, cracked floors and push blocks out of the way (kOpenWorld_Floors).
//
// A peg is a tile with the attribute 0x66 when it lies down and 0x67 when it stands. The colour that
// stands depends on the crystal switch. With the switch on, every peg is laid down when the room's
// attributes are loaded and again when a crystal would turn them, and both colours use the picture of a
// lowered peg.
#include "game_hooks_internal.h"

enum {
  kPegDown = 0x66,
  kPegUp = 0x67,
  kAttrCells = 0x1000,
  kPegPictureDown = 0x180,
};

bool GameHook_PegsLieDown(void) {
  if (!OpenWorld_On(kOpenWorld_Floors))
    return false;
  for (int i = 0; i < kAttrCells; i++) {
    if (dung_bg2_attr_table[i] == kPegUp)
      dung_bg2_attr_table[i] = kPegDown;
    if (dung_bg1_attr_table[i] == kPegUp)
      dung_bg1_attr_table[i] = kPegDown;
  }
  return true;
}

void GameHook_PegPictures(int *x, int *y) {
  if (OpenWorld_On(kOpenWorld_Floors))
    *x = *y = kPegPictureDown;
}

bool GameHook_FloorsLieOpen(void) {
  return OpenWorld_On(kOpenWorld_Floors);
}

bool GameHook_BlocksStayOut(void) {
  return OpenWorld_On(kOpenWorld_Floors);
}
