/* @layer core-game-hooks @kind native */
// The arrival of a flight that can end in the other world. The loader is the game's own; this file only
// says which world it loads and does for the player and his company what the Magic Mirror does.
#include "game_hooks_internal.h"
#include "src/load_gfx.h"
#include "src/player.h"
#include "src/tagalong.h"
#include "flight.h"

enum {
  kDarkWorld = 0x40,
  kSong_Rabbit = 4,
  kBombSettled = 0xfe,
  kFollower_Frog = 7,
  kFollower_Smith = 8,
  kFollower_Kiki = 10,
  kFollower_Chest = 12,
  kFollower_BigBomb = 13,
};


// HandleFollowersAfterMirroring (player.c) without its picture effects.
static void TakeCompanyAcross(void) {
  switch (follower_indicator) {
    case kFollower_BigBomb:
      super_bomb_indicator_unk2 = kBombSettled;
      super_bomb_indicator_unk1 = 0;
      // fall through
    case kFollower_Chest:
      if (follower_dropped) follower_dropped = follower_indicator = 0;
      break;
    case kFollower_Kiki:
      follower_indicator = 0;
      break;
    case kFollower_Frog:
    case kFollower_Smith:
      follower_indicator ^= kFollower_Frog ^ kFollower_Smith;
      LoadFollowerGraphics();
      break;
  }
}

static bool IsRabbit(void) { return savegame_is_darkworld != 0 && !link_item_moon_pearl; }

static void TakeShape(void) {
  if (IsRabbit()) {
    Link_ForceUnequipCape_quietly();
    link_is_bunny = link_is_bunny_mirror = 1;
    LoadGearPalettes_bunny();
  } else if (link_is_bunny) {
    ForceNonbunnyStatus();
    LoadActualGearPalettes();
  }
}

bool Flight_Arrive(void) {
  // The caller doubled both halves of the cursor (FluteMenu_LoadTransport).
  bool dark = ((birdtravel_var1[1] >> 1) & kFlight_DarkPlace) != 0;
  if (dark != (savegame_is_darkworld != 0)) {
    savegame_is_darkworld = dark ? kDarkWorld : 0;
    is_in_dark_world = dark;
    TakeCompanyAcross();
  }
  TakeShape();
  return dark;
}

uint8 GameHook_FlightSong(uint8 vendored) {
  return Flight_On() && IsRabbit() ? (vendored & 0xf0) | kSong_Rabbit : vendored;
}

void GameHook_FlightEnds(void) {
  if (Flight_On() && link_is_bunny && IsRabbit()) link_player_handler_state = kPlayerState_PermaBunny;
}
