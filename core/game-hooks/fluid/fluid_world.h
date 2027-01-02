/* @layer core-game-hooks @kind native */
#ifndef FLUID_WORLD_H
#define FLUID_WORLD_H

#include "src/types.h"

// The world without transitions (plans/fluid-world.html). Only one place is ever in play. What else is in the
// picture is drawn by sleeping copies of this core, which the host keeps. Nothing here does anything while no
// part is switched on, and Vanilla Safe switches all of them off.
enum {
  kFluid_Land = 1 << 0,
  kFluid_Doors = 1 << 1,
  kFluid_Rooms = 1 << 2,
  kFluid_Stairs = 1 << 3,
  kFluid_Bird = 1 << 4,
  kFluid_Places = 1 << 5,
  kFluid_All = 0x3f,
};

// Another game begins: a loaded state, the title, the file select.
void GameHook_FluidForget(void);

int WasmFluidParts(void);  // the parts in play, as bits
bool Fluid_On(uint32 part);

// ─── The border of two areas (fluid_world.c) ───
// Takes over the test for leaving an outdoor area. True: nothing more to do this frame. False: the game's own
// code goes on, and a crossing that was just decided stands on the game's own trigger line.
bool GameHook_FluidBorder(void);

// Called after each frame of the game: runs the frames of a decided change, between two pictures.
void GameHook_FluidAfterFrame(void);

// The kind of ground under the player outdoors (x in tiles, y in pixels), from the neighbour when the point
// lies outside the loaded area. Only the player asks here: what else moves outdoors stays on its own ground.
uint8 GameHook_FluidTile(uint16 x, uint16 y, uint8 own);

// ─── The view (fluid_view.c) ───
void GameHook_FluidView(int module, int *left, int *right, int *top, int *bottom);
// How far beside the original picture figures are kept, for a view that stands away from the game's camera.
int GameHook_FluidShiftBudget(bool vertical, int budget);
// The most the view may stand away from the game's camera on an axis.
int GameHook_FluidMostShift(int budget);
// How far a shake of the screen moves this picture of the land.
int GameHook_FluidShake(bool vertical);

// ─── The place that was left, over the new one (fluid_cover.c) ───
void GameHook_FluidCoverBegin(void);
void GameHook_FluidCoverSprites(void);
// |shown| names the layer of each pixel, counted like the line buffers, so the HUD stays above the cover.
void GameHook_FluidCoverLine(uint32 *line, const uint16 *shown, int row);
void GameHook_FluidCoverEnd(void);

// ─── The sleeping places under the picture (fluid_under.c) ───
void GameHook_FluidUnder(void);
// Takes the figures of a line away where the land beside stands in front of them.
void GameHook_FluidFront(uint16 *shown, int y);
// A row of that picture as bright as the screen is now, for ppu.c.
struct Ppu;
const uint32 *GameHook_FluidUnderRow(const struct Ppu *ppu, const uint32 *row);

// Puts the records of the sleeping places into the light picture (fluid_light.c). Always called, so the own
// figures are counted.
void Fluid_MergeLight(uint8 *mask, uint8 *entries, int width, int height);

// ─── The sound of the hidden frames (fluid_sound.c) ───
// True: this frame is hidden and its sound orders are kept. A shown frame gets the kept ones added.
uint8 GameHook_FluidMusicGain(void);
bool GameHook_FluidKeepsSound(uint8 *ports);

// ─── The bird (fluid_bird.c) ───
// True: this frame of the flute's map screen belongs to the flight over the land.
bool GameHook_FluidFlight(void);

// ─── A sleeping copy (fluid_sleep.c) ───
// True in a sleeping copy: this frame moved and drew what lives there, and the place's own code must not run. Also
// true in the true core for the beat in which a warp or the mirror takes hold (fluid_places.c).
bool GameHook_FluidSleeps(void);

// ─── Coming back (fluid_return.c) ───
// True: this enemy is not there yet, or is hidden by smoke.
bool GameHook_FluidWaits(int k);

// ─── The way through an inner door (fluid_room.c) ───
// True while the controller moves or holds the player in an open doorway.
bool GameHook_FluidWalksIn(void);
void GameHook_FluidDoorPad(uint16 pad);

// The direction that led him up a spiral stair, taken out of |inputs| until he lets it go (fluid_stairs.c).
int GameHook_FluidPad(int inputs);

// ─── The player in the air (fluid_bird.c) ───
bool GameHook_FluidHidesPlayer(void);
void Fluid_PlayerRows(bool hidden, int count);

#endif  // FLUID_WORLD_H
