/* @layer core-game-hooks @kind native */
// What the seed allows the bird, and where the player has been.
#include "game_hooks_internal.h"
#include "minigames/seed_tables.h"
#include "save_bytes.h"
#include "flight.h"

enum {
  kLevel_DarkToo = 1,      // it comes in the Dark World and lands there
  kLevel_BothWorlds = 2,   // and it crosses from either world to the other
  kRule_LightBeen = 1,     // only places of the Light World he has been to
  kRule_DarkBeen = 2,      // the same for the Dark World
  kRule_CrossBeen = 4,     // it crosses only once he has been in the Dark World
  kRule_NeedsPearl = 8,    // nobody without the Moon Pearl is brought to the Dark World
  kRule_RabbitCalls = 16,  // a rabbit can play the flute
  kDarkWorldBit = 0x40,
  kFirstSpecialArea = 0x80,
  kFluteWithBird = 2,
};

#define been_places ((uint8 *)(g_ram + SRM_FLIGHT_BEEN))
#define been_in_dark_world (g_ram[SRM_FLIGHT_DARK_SEEN])

static struct {
  uint8 level, rules;
  uint16 places;
} g_flight;

// |level| 0 to 2, |places| one bit per landing place, |rules| the kRule_ bits.
EMSCRIPTEN_KEEPALIVE
void WasmSetFlight(int level, int places, int rules) {
  g_flight.level = (uint8)level;
  g_flight.places = (uint16)places;
  g_flight.rules = (uint8)rules;
}

bool Flight_On(void) { return g_flight.level != 0 && (enhanced_features4 & kSeedTables_Gate) != 0; }

static bool HasRule(uint8 rule) { return (g_flight.rules & rule) != 0; }

static bool PlaceIsOpen(int place) {
  bool dark = (place & kFlight_DarkPlace) != 0;
  if (!(g_flight.places >> place & 1)) return false;
  return !HasRule(dark ? kRule_DarkBeen : kRule_LightBeen) || (been_places[dark] >> (place & 7) & 1) != 0;
}

static bool MayCross(bool to_dark) {
  if (g_flight.level < kLevel_BothWorlds) return false;
  return !to_dark || !HasRule(kRule_CrossBeen) || been_in_dark_world != 0;
}

static bool OffersFrom(int place, bool from_dark) {
  bool to_dark = (place & kFlight_DarkPlace) != 0;
  if (to_dark && HasRule(kRule_NeedsPearl) && !link_item_moon_pearl) return false;
  return PlaceIsOpen(place) && (to_dark == from_dark || MayCross(to_dark));
}

bool Flight_Offers(int place) { return OffersFrom(place, savegame_is_darkworld != 0); }

uint16 Flight_OfferedFrom(bool dark) {
  uint16 offered = 0;
  for (int place = 0; place < kFlight_AllPlaces; place++)
    if (OffersFrom(place, dark)) offered |= 1 << place;
  return offered;
}

uint16 Flight_Offered(void) { return Flight_OfferedFrom(savegame_is_darkworld != 0); }

int Flight_NextPlace(int place, int step) {
  for (int i = 0; i < kFlight_AllPlaces; i++) {
    place = (place + step) & (kFlight_AllPlaces - 1);
    if (Flight_Offers(place)) return place;
  }
  return place;
}

int Flight_PlaceInOtherWorld(int place) {
  int other = place ^ kFlight_DarkPlace;
  for (int i = 0; i < kFlight_Places; i++) {
    int next = (other & kFlight_DarkPlace) | ((other + i) & 7);
    if (Flight_Offers(next)) return next;
  }
  return place;
}

void Flight_Pick(int place) {
  birdtravel_var1[0] = place & 7;
  birdtravel_var1[1] = (uint8)place;
}

int Flight_Picked(void) { return birdtravel_var1[1] & (kFlight_AllPlaces - 1); }

void Flight_Remember(void) {
  if (!Flight_On() || main_module_index != MODULE_OVERWORLD || submodule_index != 0 || player_is_indoors) return;
  uint8 area = BYTE(overworld_screen_index);
  if (area >= kFirstSpecialArea) return;
  bool dark = (area & kDarkWorldBit) != 0;
  if (dark) been_in_dark_world = 1;
  for (int k = 0; k < kFlight_Places; k++)
    if (kBirdTravel_ScreenIndex[k] == (area & ~kDarkWorldBit)) been_places[dark] |= 1 << k;
}

bool Flight_HearsRabbit(void) { return Flight_On() && HasRule(kRule_RabbitCalls); }

bool GameHook_RabbitCallsBird(uint8 item) {
  return item == kFlight_FluteSlot && link_item_flute >= kFluteWithBird && Flight_HearsRabbit();
}

// Without the pearl and the mirror a rabbit has no way out of the Dark World but this one, and once
// Agahnim is beaten the game would set him on the pyramid instead.
bool GameHook_QuitLeavesDarkWorld(bool vendored) {
  return vendored || (Flight_On() && !link_item_moon_pearl && !link_item_mirror);
}

// The offered places for the host, one bit each, or -1 while the original flight is on.
EMSCRIPTEN_KEEPALIVE
int WasmFlightOffered(void) { return Flight_On() ? Flight_Offered() : -1; }
