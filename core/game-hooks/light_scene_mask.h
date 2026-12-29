/* @layer core-game-hooks @kind native */
// The two bytes per pixel of the light picture: the layer that painted the pixel, and whose sprite lies
// there, also where a tree or a roof covers it.
#ifndef GAME_HOOKS_LIGHT_SCENE_MASK_H
#define GAME_HOOKS_LIGHT_SCENE_MASK_H

#include "src/types.h"

enum {
  kLightLayer_Backdrop = 0,
  kLightLayer_Ground = 1,
  kLightLayer_GroundOver = 2,
  kLightLayer_Overlay = 3,
  kLightLayer_Hud = 4,
  kLightLayer_Gap = 5,
  kLightLayer_Sprite = 6,
};

typedef struct LightMask {
  uint8 *data;
  int width, height;
  uint32 serial;
  // False when the last frame drawn had no ground to light: the world map, a black screen.
  bool fresh;
} LightMask;

const LightMask *LightMask_Last(void);
void LightMask_Free(void);

#endif  // GAME_HOOKS_LIGHT_SCENE_MASK_H
