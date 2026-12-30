/* @layer core-game-hooks @kind native */
#ifndef ROOM_CHANGE_STEP_H
#define ROOM_CHANGE_STEP_H

// Step 6 of the menu module: the room goes dark and comes back. Call site: Module_Messaging_6 (messaging.c).
void GameHook_RoomChangeStep(void);

#endif  // ROOM_CHANGE_STEP_H
