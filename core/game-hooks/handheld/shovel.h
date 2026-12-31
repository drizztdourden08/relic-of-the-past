/* @layer core-game-hooks @kind native */
// The Shovel digs up and down as well. All of it stays the original game while the option is off.
#ifndef HANDHELD_SHOVEL_H
#define HANDHELD_SHOVEL_H

#include "src/types.h"

enum { kItem_Shovel = 2 };  // the row of the Shovel in TileDetect_MainHandler

/** True while a dig goes up or down and not to the side. */
bool Handheld_DigsUpOrDown(void);

/** Moves the clod |step| of a dig. Call site: Ancilla17_ShovelDirt (ancilla.c). */
void GameHook_ShovelDirtAt(int step, Point16U *at);

/** Throws the find |k| of the Digging Game out of the hole. Call site: DiggingGameGuy_AttemptPrizeSpawn. */
void GameHook_ShovelThrows(int k);

/** Gives Link the frames of a dig up or down. Call site: LinkOam_Main (player_oam.c). */
void GameHook_ShovelPose(uint8 pose, uint8 frame, uint8 x, uint8 y);

#endif  // HANDHELD_SHOVEL_H
