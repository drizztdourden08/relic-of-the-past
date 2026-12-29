/* @layer core-game-hooks @kind native */
// What the player has been shown so far, for the maps the host draws (map_memory.c).
#ifndef MAP_MEMORY_H
#define MAP_MEMORY_H

// Called by GameHook_ModuleFrameEnd. A no-op while kFeatures2_MapMemory is clear.
void MapMemory_FrameEnd(void);

#endif  // MAP_MEMORY_H
