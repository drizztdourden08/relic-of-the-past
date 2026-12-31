/* @layer core-game-hooks @kind native */
// Smoke of the fluid world. An enemy that has to be somewhere else vanishes in a cloud, or comes out of one; a
// small one stands where a pot or a bush is whole again.
//
// The clouds are drawn into the picture as other players are (other_players.h): colors of their own, a place in the
// drawing order, the floor's own priority. So they stand before and behind figures as the game would have it, and
// light, fades and the wide view treat them as a figure. Nothing in WRAM, VRAM, OAM or the saves changes.
#ifndef GAME_HOOKS_FLUID_SMOKE_H
#define GAME_HOOKS_FLUID_SMOKE_H

#include "src/types.h"
#include "snes/ppu.h"

enum {
  kSmoke_Max = 16,
  kSmoke_None = -1,
};

enum { kSmoke_Gone,
       kSmoke_Back,
       kSmoke_Grow };

typedef struct SmokeWish {
  uint8 kind, floor;
  uint16 x, y;  // the middle of the feet, in pixels of the world
  uint8 width, height;
  uint16 seed;
} SmokeWish;

// The number of the cloud, or kSmoke_None while all are in use: then the figure changes without smoke.
int Smoke_Start(const SmokeWish *wish);
// From this moment on the cloud hides the figure: take it away or put it there.
bool Smoke_Covers(int smoke);
bool Smoke_IsOver(int smoke);
// Once per shown picture, with the frames of the game that passed since the last one.
void Smoke_Tick(int frames);
void Smoke_Clear(void);

// For the picture (other_players.c): whether there is a cloud to draw now, and the clouds themselves.
bool Smoke_IsShown(void);
void Smoke_HandOver(const Ppu *ppu);

#endif  // GAME_HOOKS_FLUID_SMOKE_H
