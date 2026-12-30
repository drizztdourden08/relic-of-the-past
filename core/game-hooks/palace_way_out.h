/* @layer core-game-hooks @kind native */
#ifndef PALACE_WAY_OUT_H
#define PALACE_WAY_OUT_H

// Called after the room tags of a frame on which the player has already begun to leave the palace.
// Call site: Module07_Dungeon (dungeon.c).
void GameHook_KeepWayOutStep(void);

#endif  // PALACE_WAY_OUT_H
