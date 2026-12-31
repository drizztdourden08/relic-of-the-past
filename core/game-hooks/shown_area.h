/* @layer core-game-hooks @kind native */
#ifndef GAME_HOOKS_SHOWN_AREA_H
#define GAME_HOOKS_SHOWN_AREA_H

// The area the picture shows, or -1. Memory keeps the last area on the title, the file screens, the opening
// story, the Triforce room, the ending and the choice of a starting point, though none of them shows it.
int32 ShownArea(void);

#endif  // GAME_HOOKS_SHOWN_AREA_H
