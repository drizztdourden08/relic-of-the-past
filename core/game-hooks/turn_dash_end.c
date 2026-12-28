/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "src/player.h"

void GameHook_TurnDashEnds(void) {
  if (!(enhanced_features0 & kFeatures0_TurnWhileDashing))
    return;
  link_is_running = 0;
  if (!link_is_bunny_mirror)
    link_player_handler_state = kPlayerState_Ground;
  else
    link_player_handler_state = link_item_moon_pearl ? kPlayerState_TempBunny : kPlayerState_PermaBunny;
}
