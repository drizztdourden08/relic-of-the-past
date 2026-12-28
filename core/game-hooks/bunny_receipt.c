/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "src/player.h"

uint8 GameHook_StateAfterReceipt(uint8 vanilla_state) {
  if (!GrantSeamOpen() || !link_is_bunny_mirror || vanilla_state != kPlayerState_Ground)
    return vanilla_state;
  return link_timer_tempbunny != 0 || link_item_moon_pearl ? kPlayerState_TempBunny : kPlayerState_PermaBunny;
}
