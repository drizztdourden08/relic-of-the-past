/* @layer core-game-hooks @kind native */
// Which medallion opens the two dungeons that ask for one (medallion_gates.c).
#ifndef MEDALLION_GATES_H
#define MEDALLION_GATES_H

#include "src/types.h"

// What a gate asks for. Zero is an empty entry: the medallion of the original game.
enum {
  kGateAsks_Original = 0,
  kGateAsks_Bombos = 1,
  kGateAsks_Ether = 2,
  kGateAsks_Quake = 3,
  kGateAsks_Nothing = 4,  // the dungeon stands open
};

// At the end of a medallion: starts the scene that opens the dungeon when it was used on the right
// spot and is the one the place asks for.
void GameHook_MedallionEnds(uint8 medallion);

// Before a frame is drawn: the picture on the ground shows the medallion the gate asks for.
void GameHook_MedallionSigns(uint16 *vram);

// The table, read by medallion_signs.c. |gate| is 0 for Misery Mire, 1 for Turtle Rock.
uint8 MedallionGates_Asks(int gate);
bool MedallionGates_SignsHidden(void);

// Frame end (GameHook_ModuleFrameEnd): a gate that asks for nothing stands open.
void MedallionGates_FrameEnd(void);

#endif  // MEDALLION_GATES_H
