/* @layer core-game-hooks @kind native */
#ifndef GAME_HOOKS_PRIZE_SCENE_H
#define GAME_HOOKS_PRIZE_SCENE_H

#include "src/types.h"

// ─── Crystal scene (crystal_scene.c) ───
int GameHook_CrystalCutsceneSlot(int vanilla_slot);
void GameHook_PlaceCrystalScene(int maiden);
void GameHook_ForeignSceneEnds(void);

// ─── Prize marks of the world map (map_prize_marks.c) ───
int GameHook_NpcGrantForRoom(uint16 room, uint8 vanilla_item);
bool GameHook_PalacePrizeTaken(int palace);
bool GameHook_MapMarkDone(int mark, bool vanilla_done);
bool MapMark_IsDone(int mark, bool vanilla_done);
bool MapMark_PrizeIsTold(int mark);
bool GameHook_MapSwordGoal(uint16 *x, uint16 *y);
bool GameHook_MapMarkIsNumber(int *spr, uint8 *big, uint8 *flags, uint8 *ch, bool vanilla_number);

#endif  // GAME_HOOKS_PRIZE_SCENE_H
