/* @layer core-game-hooks @kind native */
// Creatures made of several bodies: a worm's rings, a chain and its ball, the necks of a boss. The game
// draws them as one sprite; the light gives each body its own number, so each casts its own shadow
// (light_scene_cast.c).
#ifndef GAME_HOOKS_LIGHT_SCENE_BODIES_H
#define GAME_HOOKS_LIGHT_SCENE_BODIES_H

#include "src/types.h"

struct Ppu;

enum { kLightBody_Whole = 0 };

// Whether |sprite| is one of the creatures this file splits.
bool LightBodies_Knows(uint8 sprite);
// Sorts the entries of the frame. Call once a frame, before the two below.
void LightBodies_Begin(const struct Ppu *ppu);
// The body an OAM slot belongs to, 1 and up, or kLightBody_Whole for a sprite of one body.
uint8 LightBodies_Of(int slot);
// How high that body is above its own oval, or -1 when the game draws none under it.
int LightBodies_Height(int slot);

#endif  // GAME_HOOKS_LIGHT_SCENE_BODIES_H
