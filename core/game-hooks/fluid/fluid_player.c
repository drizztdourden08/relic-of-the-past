/* @layer core-game-hooks @kind native */
// Whether the player is drawn. A sleeping copy never shows him: he stands in the true one. In the air the bird's
// own drawing takes his place.
#include "../game_hooks_internal.h"
#include "fluid_state.h"

static bool s_hidden;

void Fluid_HidePlayer(bool hidden) { s_hidden = hidden; }

bool GameHook_FluidHidesPlayer(void) { return s_hidden || Fluid_IsSleeping(); }
