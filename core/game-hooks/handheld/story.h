/* @layer core-game-hooks @kind native */
// The legend at the start of a new game (story_at_start.c).
#ifndef HANDHELD_STORY_H
#define HANDHELD_STORY_H

#include "src/types.h"

/** A file is about to be entered. True when the legend is told first. Call site: Module05_LoadFile (misc.c). */
bool StoryAtStart_Begins(void);

/** True while the legend of a new game runs, which no button skips. Call site: Module14_Attract (attract.c). */
bool StoryAtStart_Runs(void);

/** The last scene is over. True when the new game goes on from here. Call site: AttractScene_EndOfStory (attract.c). */
bool StoryAtStart_Ends(void);

#endif  // HANDHELD_STORY_H
