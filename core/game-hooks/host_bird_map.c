/* @layer core-game-hooks @kind native */
// The bird's landing choice on a map of the host.
//
// The flute's map screen starts with a fade out (state 0), loads the map, takes the choice and loads the
// chosen land. While the host wants the choice, state 0 waits with nothing changed yet, the host shows its
// own map and hands back a number. From there the game runs its own states again: the fade out, then
// straight to the ones that load the land, because the map in between was never needed.
//
// To stay is the game's own way out of a cancelled flight: the land under the player loads again and the
// bird puts him down where he stood.
//
// Gate: kFeatures2_HostMenu with the host's takeover (HostMenu_Holding), and the host's own wish. With
// either one off the hook returns false on its first line and the game's map screen runs.
#include "game_hooks_internal.h"
#include "host_bird_map.h"
#include "host_menu_hooks.h"
#include "flight/flight.h"
#include "handheld/world.h"
#include "session_marks.h"

enum {
  kState_FadeOut = 0,
  kState_LoadMap = 1,
  kState_RestoreGraphics = 6,
  kSubmodule_BirdMap = 10,
  kBirdPlaces = 8,
  kChoice_Open = -2,
  kChoice_Stay = -1,
  kButton_Cancel = 0x40,
  kDarkWorldBit = 0x40,
};

static bool g_wanted_bird;

static SESSION_MARK int g_choice = kChoice_Open;
static SESSION_MARK int g_pointed = kChoice_Open;

static bool BirdMapStands(void) {
  return main_module_index == MODULE_MENU && submodule_index == kSubmodule_BirdMap && overworld_map_state == kState_FadeOut;
}

static bool Waiting(void) {
  return g_wanted_bird && HostMenu_Holding() && g_choice == kChoice_Open;
}

bool GameHook_HostBirdMap(void) {
  if (overworld_map_state == kState_FadeOut) return Waiting();
  if (g_choice == kChoice_Open || overworld_map_state != kState_LoadMap) return false;
  some_menu_ctr = g_choice == kChoice_Stay ? kButton_Cancel : 0;
  int place = g_choice == kChoice_Stay ? 0 : g_choice;
  if (Flight_On())
    Flight_Pick(place);
  else
    birdtravel_var1[0] = place == kNinth_Place ? kNinth_Cursor : place;
  g_choice = g_pointed = kChoice_Open;
  INIDISP_copy = 1;
  overworld_map_state = kState_RestoreGraphics;
  return false;
}

// GATE: HostMenu. Recorded whatever the gate says; the hook asks the gate itself.
EMSCRIPTEN_KEEPALIVE
void WasmHostBirdSetWanted(int on) {
  g_wanted_bird = (on != 0);
  g_choice = g_pointed = kChoice_Open;
}

// 1 while the game waits for the host's choice.
EMSCRIPTEN_KEEPALIVE
int WasmHostBirdAsked(void) {
  return BirdMapStands() && Waiting() ? 1 : 0;
}

static bool IsPlace(int place) {
  if (place == kChoice_Stay) return true;
  if (place == kNinth_Place) return NinthLanding_Offered();
  return Flight_On() ? place >= 0 && place < kFlight_AllPlaces && Flight_Offers(place) : place >= 0 && place < kBirdPlaces;
}

// The place under the host's cursor, not chosen yet, so that its land can be prepared.
EMSCRIPTEN_KEEPALIVE
void WasmHostBirdPoint(int place) {
  if (BirdMapStands() && Waiting() && IsPlace(place)) g_pointed = place;
}

static int PlaceUnderCursor(void) {
  if (Flight_On()) return Flight_Picked();
  return birdtravel_var1[0] == kNinth_Cursor ? kNinth_Place : birdtravel_var1[0];
}

int HostBird_AreaAhead(void) {
  int place = g_choice != kChoice_Open ? g_choice : g_pointed;
  if (place == kChoice_Stay) return -1;
  if (place < 0) place = PlaceUnderCursor();
  if (place == kNinth_Place) return kNinth_Area;
  return kBirdTravel_ScreenIndex[place & (kBirdPlaces - 1)] | (Flight_On() && place & kFlight_DarkPlace ? kDarkWorldBit : 0);
}

// The landing place 0-7, 8-15 for the Dark World in a seed that offers it, 16 for the ninth one, or -1 to
// stay. Returns 1 when the game took it.
EMSCRIPTEN_KEEPALIVE
int WasmHostBirdChoose(int place) {
  if (!BirdMapStands() || !Waiting() || !IsPlace(place)) return 0;
  g_choice = place;
  return 1;
}
