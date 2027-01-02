/* @layer core-game-hooks @kind native */
// What the ground gives away: buried Rupees, small finds of the Shovel and rocks that sparkle.
#ifndef HANDHELD_GROUND_FINDS_H
#define HANDHELD_GROUND_FINDS_H

#include "src/types.h"

/** A clod came out where nothing else was found. Call site: LinkItem_Shovel (player.c). */
void GameHook_ShovelFinds(void);

/** An area was built. Call site: Overworld_HandleOverlaysAndBombDoors (overworld.c). */
void GameHook_AreaMayHaveSparkle(void);

/** One frame outdoors. Call site: Module09_Overworld (overworld.c). */
void GameHook_SparklingRock(void);

/** A swing of the sword met the outdoor tile |pos|. */
void SparklingRock_Struck(uint16 pos);

typedef struct FindSpray {
  uint8 sprite, count;
  uint16 x, y;
  uint8 dir;  // 0 up, 1 down, 2 left, 3 right
} FindSpray;

/** Throws |count| finds out of one spot, most of them towards |dir|. */
void Finds_Spray(const FindSpray *spray);

#endif  // HANDHELD_GROUND_FINDS_H
