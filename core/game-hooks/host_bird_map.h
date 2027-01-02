/* @layer core-game-hooks @kind native */
// The bird's landing choice on a map of the host (host_bird_map.c).
#ifndef HOST_BIRD_MAP_H
#define HOST_BIRD_MAP_H

#include "src/types.h"

// First statement of Module0E_0A_FluteMenu: true while the host still chooses, and the caller returns.
bool GameHook_HostBirdMap(void);

// The area the flight on the open map leads to: the chosen place, the one under the cursor of the host or of the
// game's own map. -1 when the player stays.
int HostBird_AreaAhead(void);

#endif  // HOST_BIRD_MAP_H
