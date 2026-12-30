/* @layer core-game-hooks @kind native */
// The flute in both worlds: for a play mode (kOpenWorld_DarkFlute) and for a seed (flight/).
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
  kFluteAsleep = 2,
};

static bool IsOutside(void) {
  return !player_is_indoors && overworld_screen_index < kFirstSpecialArea && main_module_index == MODULE_OVERWORLD;
}

bool GameHook_FluteIsHeard(bool vendored) {
  if (Flight_On())
    return IsOutside() && (Flight_Offered() != 0 || (vendored && link_item_flute == kFluteAsleep));
  return vendored || (OpenWorld_On(kOpenWorld_DarkFlute) && IsOutside());
}

uint16 OpenWorld_BirdPlacesFrom(bool dark) {
  if (Flight_On())
    return Flight_OfferedFrom(dark);
  uint16 own = (1 << kLandingSpots) - 1;
  if (!dark)
    return own;
  return OpenWorld_On(kOpenWorld_DarkFlute) ? (uint16)(own << kLandingSpots) : 0;
}

uint16 GameHook_BirdLanding(int k, uint16 vendored) {
  if (k >= kLandingSpots)
    return vendored;
  bool dark = Flight_On() ? Flight_Arrive() : savegame_is_darkworld && OpenWorld_On(kOpenWorld_DarkFlute);
  if (!dark)
    return vendored;
  if (k == kWalledSpot)
    link_x_coord += kWalledSpotStep;
  return vendored | kDarkWorldBit;
}
