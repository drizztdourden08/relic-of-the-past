/* @layer core-game-hooks @kind native */
// Figures that stand apart but are drawn by one sprite: the father of the grove, his spare balls, the
// animals and the ball in play are all one sprite of the game. The light gives each its own number, so each
// is lit and casts its shadow where it stands (light_scene_cast.c).
#ifndef GAME_HOOKS_LIGHT_SCENE_APART_H
#define GAME_HOOKS_LIGHT_SCENE_APART_H

#include "src/types.h"

struct Ppu;

// Names the figures of every sprite that has more than one, in |body| and |height| (light_scene_bodies.h),
// 128 each. A sprite of one figure, and a creature light_scene_bodies.c knows, keeps what stands there.
void LightApart_Name(const struct Ppu *ppu, uint8 *body, int16 *height);

#endif  // GAME_HOOKS_LIGHT_SCENE_APART_H
