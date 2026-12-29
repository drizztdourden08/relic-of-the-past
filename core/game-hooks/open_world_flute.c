/* @layer core-game-hooks @kind native */
// The flute in both worlds (kOpenWorld_DarkFlute).
//
// The bird knows eight landing spots of the light world. The two worlds share their coordinates, and
// all eight spots are ground in the dark world too, except the third, which is inside a wall there and
// moves one block to the right. The world byte of the save names the world, so the landing takes the
// dark twin of the spot's screen and the rest of the loader follows from the screen.
#include "game_hooks_internal.h"

enum {
  kFirstSpecialArea = 0x80,
  kDarkWorldBit = 0x40,
  kLandingSpots = 8,
  kWalledSpot = 2,
  kWalledSpotStep = 16,
};

bool GameHook_FluteIsHeard(bool vendored) {
  if (vendored || !OpenWorld_On(kOpenWorld_DarkFlute))
    return vendored;
  return !player_is_indoors && overworld_screen_index < kFirstSpecialArea && main_module_index == MODULE_OVERWORLD;
}

uint16 GameHook_BirdLanding(int k, uint16 vendored) {
  if (k >= kLandingSpots || !savegame_is_darkworld || !OpenWorld_On(kOpenWorld_DarkFlute))
    return vendored;
  if (k == kWalledSpot)
    link_x_coord += kWalledSpotStep;
  return vendored | kDarkWorldBit;
}
