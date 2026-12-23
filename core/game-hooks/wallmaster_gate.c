/* @layer core-game-hooks @kind native */
// Wallmasters stay defeated (kFeatures4_WallmastersStayDefeated).
//
// The hand (sprite 0x90) is dropped by overlord 9, which counts down and drops another one for as
// long as it exists. Overlords are loaded with the room and, indoors, are never unloaded before the
// room is left (Overlord_CheckIfActive returns at once indoors). So retiring the room's spawners is
// the whole rule: the next room load reads them back from the room's sprite list.
//
// A defeated hand is told apart from one that leaves by its sprite state. A hand that climbs back
// up, or one that carries the player off, goes from active straight to an empty slot. Only a
// defeated one passes through a dying state (1 to 7), and it stays there for several frames.
//
// Nothing is stored here. The retired spawner is the game's own overlord table, which a save state
// already holds, so a state taken after the kill restores the same quiet room.
#include "game_hooks_internal.h"

enum {
  kWallmasterSprite = 0x90,
  kWallmasterSpawner = 9,
  kSpriteSlots = 16,
  kOverlordSlots = 8,
  kFirstDyingState = 1,
  kLastDyingState = 7,
};

static bool WallmasterIsDying(void) {
  for (int k = 0; k < kSpriteSlots; k++) {
    if (sprite_type[k] != kWallmasterSprite)
      continue;
    if (sprite_state[k] >= kFirstDyingState && sprite_state[k] <= kLastDyingState)
      return true;
  }
  return false;
}

// Frame end (GameHook_ModuleFrameEnd). With the bit clear this reads one word and returns, so the
// spawner runs exactly as it shipped.
void WallmasterGate_FrameEnd(void) {
  if (!(enhanced_features4 & kFeatures4_WallmastersStayDefeated))
    return;
  if (!player_is_indoors || !WallmasterIsDying())
    return;
  for (int k = 0; k < kOverlordSlots; k++) {
    if (overlord_type[k] == kWallmasterSpawner)
      overlord_type[k] = 0;
  }
}
