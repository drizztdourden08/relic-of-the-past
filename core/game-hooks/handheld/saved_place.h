/* @layer core-game-hooks @kind native */
// The two ways to a saved place (saved_place_load.c) and the kinds of it.
#ifndef HANDHELD_SAVED_PLACE_H
#define HANDHELD_SAVED_PLACE_H

#include "src/types.h"

enum {
  kSavedPlace_None = 0,
  kSavedPlace_Outdoors = 1,
  kSavedPlace_Dungeon = 2,
  kSavedPlace_Arrives = 0x40,  // the spot is loading
  kSavedPlace_Asked = 0x80,  // the question is on the screen
};

void SavedPlace_EnterDungeon(uint8 world, uint16 entrance);
void SavedPlace_EnterArea(uint8 area, uint16 x, uint16 y);

#endif  // HANDHELD_SAVED_PLACE_H
