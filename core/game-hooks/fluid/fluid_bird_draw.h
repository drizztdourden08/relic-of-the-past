/* @layer core-game-hooks @kind native */
// How the bird and the player on it look in the air (fluid_bird_draw.c). fluid_bird.c flies them.
#ifndef GAME_HOOKS_FLUID_BIRD_DRAW_H
#define GAME_HOOKS_FLUID_BIRD_DRAW_H

#include "src/types.h"
#include "snes/ppu.h"

// One frame of the way, as the host writes it.
typedef struct FluidWayEntry {
  int32 view_x, view_y;
  int32 ground_x, ground_y;
  int32 height;
  int32 shown;  // how much of the picture is shown, 1 << 20 for all of it: in coarser steps the land would tremble
  int32 cloud;  // 0 to 256
} FluidWayEntry;

// The entry |frames| after the one shown now, never past the last.
const FluidWayEntry *FluidBird_WayAhead(int frames);
int FluidBird_FramesLeft(void);

void BirdDraw_Begin(void);
void BirdDraw_Frame(void);
// For the picture (other_players.c), like the smoke.
bool BirdDraw_IsShown(void);
void BirdDraw_HandOver(const Ppu *ppu);

#endif  // GAME_HOOKS_FLUID_BIRD_DRAW_H
