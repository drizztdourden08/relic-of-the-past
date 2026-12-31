/* @layer core-game-hooks @kind native */
#ifndef GAME_HOOKS_SHOWN_AREA_H
#define GAME_HOOKS_SHOWN_AREA_H

// The area the picture shows, or -1. Memory keeps the last area on the title, the file screens, the opening
// story, the Triforce room, the ending and the choice of a starting point, though none of them shows it.
int32 ShownArea(void);

// The room the picture shows, or -1. The game keeps its room number too while the picture is something else: in the
// black scene of a freed maiden, for which it empties the map of the room and stays in play, and on the map of a
// dungeon. Light, fires, ground, water and weather all go by this one answer.
int32 ShownRoom(void);

#endif  // GAME_HOOKS_SHOWN_AREA_H
