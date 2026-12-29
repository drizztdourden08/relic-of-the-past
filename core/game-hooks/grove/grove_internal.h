/* @layer core-game-hooks @kind native */
// What every file of the two games in the clearing includes.
#ifndef GROVE_INTERNAL_H
#define GROVE_INTERNAL_H

#include "game_hooks_internal.h"
#include "save_bytes.h"
#include "grove/grove.h"
#include "minigames/minigame_lists.h"
#include "src/player.h"
#include "src/sprite.h"

static inline bool Grove_InDark(void) { return BYTE(overworld_screen_index) == kGrove_DarkArea; }

#endif  // GROVE_INTERNAL_H
