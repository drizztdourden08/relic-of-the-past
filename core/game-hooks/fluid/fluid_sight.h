/* @layer core-game-hooks @kind native */
// What is uncovered inside a building (fluid_sight.c), and the black over the rest (fluid_veil.c).
#ifndef FLUID_SIGHT_H
#define FLUID_SIGHT_H

#include "fluid_state.h"

enum { kFluid_Right,
       kFluid_Left,
       kFluid_Down,
       kFluid_Up,
       kFluid_Sides };
enum { kFluid_Whole = 256 };

void Fluid_SightFrame(void);
// In a new room: only the one he comes from is uncovered, |left| of it, on |from_side| (-1 for none).
void Fluid_SightEnter(int from_side, FluidRect left);
// How much of the black is gone, up to kFluid_Whole.
int Fluid_QuarterShare(int quarter);
const FluidRect *Fluid_SidePart(int side, int *share);
bool Fluid_SeesBeyond(void);  // something besides the game's own picture of the room is uncovered
int Fluid_WayOf(int side);    // the cell along this side where the way out was seen

FluidRect Fluid_RoomRect(uint16 room);
FluidRect Fluid_QuarterRect(int quarter);  // of the loaded room
FluidRect Fluid_ShownPart(void);  // what the game's camera may show of the loaded room
uint32 Fluid_JoinedQuarters(int quarter);  // it and all that no wall divides from it, one bit each
FluidRect Fluid_JoinedPart(void);          // the same for the quarter the player is in, where it makes one rectangle

FluidRect Fluid_UncoveredPart(void);  // that and the halves the player has seen besides
bool Fluid_ShowsWholeRoom(void);  // a copy that draws the floor below (fluid_below.c)
FluidRect Fluid_PartBefore(void);  // the same in the last frame of play

bool Fluid_VeilIsOn(void);
bool Fluid_HostCovers(void);
bool Fluid_LightDrawsDark(void);
void Fluid_VeilLine(uint32 *line, const uint16 *shown, const uint8 *owner, int row, uint32 *shares);
bool Fluid_StandsAbove(uint16 shown, const uint8 *owner);  // Link and the HUD, which nothing covers

#endif  // FLUID_SIGHT_H
