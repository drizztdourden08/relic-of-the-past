/* @layer core-game-hooks @kind native */
// A dark room as it is painted, before the game darkens it: red, green and blue of every pixel, and in the
// fourth byte how bright the finished picture is there (0: the game shows nothing). Only kept in a room the
// game darkens, and only while the host asks for it.
#ifndef GAME_HOOKS_LIGHT_SCENE_PLAIN_H
#define GAME_HOOKS_LIGHT_SCENE_PLAIN_H

#include "src/types.h"

struct Ppu;

typedef struct LightPlain {
  uint8 *data;
  int width, height;
  bool fresh;
} LightPlain;

const LightPlain *LightPlain_Last(void);
void LightPlain_Free(void);
void LightPlain_Begin(int width, int height);
void LightPlain_End(const struct Ppu *ppu);

#endif  // GAME_HOOKS_LIGHT_SCENE_PLAIN_H
