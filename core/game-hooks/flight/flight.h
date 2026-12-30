/* @layer core-game-hooks @kind native */
// The bird in both worlds, as a seed wants it: where it comes, where it lands and who it takes.
//
// A landing place is a number from 0 to 15: 0 to 7 the game's own eight in the Light World, 8 to 15 the
// same eight spots in the Dark World. The two worlds share their coordinates.
//
// Gate: the shared bit of the seed's tables (minigames/seed_tables.h) and a level above the original.
// With either one off every hook here gives back what the game had and writes nothing.
#ifndef FLIGHT_FLIGHT_H
#define FLIGHT_FLIGHT_H

#include "src/types.h"

enum {
  kFlight_Places = 8,         // the places of one world
  kFlight_DarkPlace = 8,      // the bit that says Dark World in a place number
  kFlight_AllPlaces = 16,
  kFlight_FluteSlot = 8,      // the menu's number of the shovel and the flute
};

// flight_rules.c: what the seed allows.
bool Flight_On(void);
// Whether the bird can bring the player to |place| from where he stands.
bool Flight_Offers(int place);
// The offered places, bit 0 for place 0. 0 where the bird does not come at all.
uint16 Flight_Offered(void);
// The same for a player who stands in the Light World or in the Dark World.
uint16 Flight_OfferedFrom(bool dark);
// Whether the seed lets a rabbit call it.
bool Flight_HearsRabbit(void);
// The nearest offered place after |place| in the order 0 to 15, |step| being 1 or -1.
int Flight_NextPlace(int place, int step);
// The other world's version of |place|, or its nearest offered one. |place| itself when that world has none.
int Flight_PlaceInOtherWorld(int place);
// The picked place, kept in the free half of the map's own cursor (birdtravel_var1[1]).
void Flight_Pick(int place);
int Flight_Picked(void);
// Called once per frame: remembers the landing places and the world the player stands in.
void Flight_Remember(void);

// Whether a rabbit may use Y item |item|. Call site: player.c, Link_HandleYItem.
bool GameHook_RabbitCallsBird(uint8 item);
// Whether leaving the game takes the player home to the Light World. Call site: messaging.c, Death_Func15.
bool GameHook_QuitLeavesDarkWorld(bool vendored);

// flight_landing.c: the arrival.
// Puts the player into the world of the place he picked and answers whether that is the Dark World.
bool Flight_Arrive(void);
// The song of the area he arrives in, |vendored|, or the rabbit's. Call site: messaging.c,
// FluteMenu_LoadSelectedScreen.
uint8 GameHook_FlightSong(uint8 vendored);
// Once the bird has him over the ground. Call site: messaging.c, FluteMenu_FadeInAndQuack.
void GameHook_FlightEnds(void);

// flight_map.c: the choice of place and world on the game's own map.
// Runs before each frame of the flute's map screen. True when that frame is taken.
bool GameHook_FlightMap(void);
// Whether number |i| of the map shows. Call site: messaging.c, FluteMenu_HandleSelection.
bool GameHook_FlightShowsNumber(int i);
// Whether the player's own mark shows: not on the map of the other world. Same call site.
bool GameHook_FlightShowsPlayer(void);

#endif  // FLIGHT_FLIGHT_H
