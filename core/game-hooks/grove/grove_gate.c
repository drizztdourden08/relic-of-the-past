/* @layer core-game-hooks @kind native */
// When the two games in the clearing are open, and what that changes around them: the host in the
// area's list, his sprite sheets, and his empty place elsewhere.
#include "grove_internal.h"
#include "shared_slots.h"

enum {
  kMagic = 0x5a,
  kFluteAsleep = 2,      // the flute before that
  kFluteAwake = 3,       // link_item_flute after the bird came out of the weathervane
  kListFather = 0x0fe,   // the place of the host in the list of the area: the row and column of 16 px tiles
  kListBully = 0x1f1,
  kListCells = 0x600,    // the part of the list a small area fills
  kSheetAnimals = 78,    // the boy's animals, missing before the princess is saved
  kSheetFather = 74,     // the father at his table
  kSheetBully = 20,      // the bully and his friend
  kBarRoom = 0x103,
  kBullyArea = 0x43,
  kFather = 0x29,
  kBully = 0xb9,
};

static uint8 g_wanted;

// The host asks for the games with this, one bit each (kGroveGame_*): the gameplay option in the plain
// game, the seed's own options in a seed. The byte itself follows on the next frame.
EMSCRIPTEN_KEEPALIVE
void WasmSetGroveGames(int games) { g_wanted = (uint8)(games & kGroveGame_All); }

uint8 GameHook_GroveWantedByte(void) {
  return (g_wanted_gate_words[3] & kFeatures3_VanillaSafe) ? 0 : g_wanted;
}

// The flute was found, and its bird is awake. A seed can hold the shovel and the flute in one slot.
static bool FluteAwake(void) {
  return link_item_flute == kFluteAwake || (GameHook_SharedSlotsHeld() & kShared_FluteAwake) != 0;
}

static bool HasFlute(void) {
  return link_item_flute >= kFluteAsleep || (GameHook_SharedSlotsHeld() & kShared_Flute) != 0 || FluteAwake();
}

static bool IsTime(uint8 game) {
  uint8 opens = game == kGroveGame_Ball ? Grove_BallRules()->opens : Grove_PotRules()->opens;
  return opens == kGroveOpens_Start || (opens == kGroveOpens_Flute ? HasFlute() : FluteAwake());
}

bool Grove_Open(uint8 game) { return (g_ram[kRam_GroveGames] & game) != 0 && IsTime(game) && Grove_HasLines(); }

bool Grove_OpenHere(void) { return Grove_Open(Grove_InDark() ? kGroveGame_Pots : kGroveGame_Ball); }

static bool IsGrove(int area) { return area == kGrove_LightArea || area == kGrove_DarkArea; }

bool Grove_IsHost(int k) {
  return sprite_type[k] == kGrove_HostType && sprite_state[k] == 9 && g_grove->magic == kMagic && g_grove->host == k;
}

// The flute boy and his animals are not in the list while his father sits there. He only appears to a
// player without the flute, so this matters in a seed whose game opens before it.
static void ClearTheBoy(void) {
  static const uint8 kHis[4] = {0x2e, 0x9e, 0x9f, 0xa0};
  for (int at = 0; at < kListCells; at++)
    for (int i = 0; i < 4; i++)
      if (sprite_where_in_overworld[at] == kHis[i] + 1) sprite_where_in_overworld[at] = 0;
}

void GameHook_GroveHostPlace(void) {
  if (!IsGrove(overworld_area_index) || !Grove_OpenHere()) return;
  g_grove->magic = 0;
  if (!Grove_InDark()) ClearTheBoy();
  sprite_where_in_overworld[Grove_InDark() ? kListBully : kListFather] = kGrove_HostType + 1;
}

void GameHook_GroveSheets(uint8 *slot0, uint8 *slot1, uint8 *slot2, uint8 *slot3) {
  if (player_is_indoors || !IsGrove(BYTE(overworld_screen_index)) || !Grove_OpenHere()) return;
  if (Grove_InDark()) {
    *slot0 = kSheetBully;
    return;
  }
  *slot2 = kSheetAnimals;
  *slot3 = kSheetFather;
}

bool GameHook_GroveHostIsAway(int k) {
  bool father = sprite_type[k] == kFather && player_is_indoors && dungeon_room_index == kBarRoom;
  bool bully = sprite_type[k] == kBully && !player_is_indoors && BYTE(overworld_screen_index) == kBullyArea;
  if (!(father && Grove_Open(kGroveGame_Ball)) && !(bully && Grove_Open(kGroveGame_Pots))) return false;
  sprite_state[k] = 0;
  return true;
}
