/* @layer core-game-hooks @kind native */
// The bird's landing choice on a map of the host (host_bird_map.c).
#ifndef HOST_BIRD_MAP_H
#define HOST_BIRD_MAP_H

#include "src/types.h"

// First statement of Module0E_0A_FluteMenu: true while the host still chooses, and the caller returns.
bool GameHook_HostBirdMap(void);

// The worlds the bird may land in: 1 the light one, 2 the dark one.
uint8 HostBird_Worlds(void);

#endif  // HOST_BIRD_MAP_H
