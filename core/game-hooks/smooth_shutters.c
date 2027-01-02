/* @layer core-game-hooks @kind native */
// A shutter closes in four steps in place of two, and coming into a room waits only for a shutter in the way Link
// came through. A door that is open already does not move and makes no sound. Off, and in Vanilla Safe, the game's own
// code runs alone.
#include "game_hooks_internal.h"
#include "gba_alttp.h"
#include "smooth_shutters.h"
#include "src/dungeon.h"

enum { kSubmodule_Shutters = 5,
       kDoors = 12,
       kHalfFrame = 4,
       kLastFrame = 8,
       kGivesUp = 16,
       kSound_Opens = 21,
       kSound_Closes = 22,
       kAcross = 16,
       kAlong = 64 };

static bool s_enabled;

EMSCRIPTEN_KEEPALIVE
void WasmSetSmoothShutters(int enabled) { s_enabled = enabled != 0; }

static bool IsOn(void) { return s_enabled && !(enhanced_features3 & kFeatures3_VanillaSafe); }

static bool Changes(int door) {
  uint8 type = door_type_and_slot[door] & 0xfe;
  if (type != kDoorType_Shutter && type != kDoorType_ShuttersTwoWay) return false;
  bool open = (dung_door_opened_incl_adjacent & kUpperBitmasks[door]) != 0;
  return open == (dung_flag_trapdoors_down != 0);
}

// The two leaves travel from the jambs to the middle. The outer tiles go first, and the middle follows with the same
// picture of the game two frames later.
static void DrawJambs(int door) {
  uint16 *tiles = &dung_bg2[dung_door_tilemap_address[door] >> 1];
  bool horizontal = (dung_door_direction[door] & 2) == 0;
  int across = horizontal ? 1 : 64, along = horizontal ? 64 : 1;
  uint16 middle[4][2];
  for (int i = 0; i < 4; i++)
    for (int j = 0; j < 2; j++) middle[i][j] = tiles[i * along + (j + 1) * across];
  DrawShutterDoorSteps(door);
  for (int i = 0; i < 4; i++)
    for (int j = 0; j < 2; j++) tiles[i * along + (j + 1) * across] = middle[i][j];
}

// The door's bit is turned for the drawing alone at the third step: its middle can still be passed.
static void Step(int door, int frame, bool jambs) {
  const int mask = kUpperBitmasks[door];
  if (frame > kHalfFrame) dung_door_opened_incl_adjacent ^= mask;
  if (jambs) DrawJambs(door);
  else DrawShutterDoorSteps(door);
  if (frame > kHalfFrame && frame < kLastFrame) dung_door_opened_incl_adjacent ^= mask;
}

static void Land(int door, bool closing) {
  // Only shutters in play are heard, not a room made ready for the way in.
  if (submodule_index == kSubmodule_Shutters)
    sound_effect_2 = GbaAlttp_ShutterSound(door, closing ? kSound_Closes : kSound_Opens);
  Dungeon_LoadToggleDoorAttr_OtherEntry(door);
}

static bool DrawFrame(int frame, bool closing, bool jambs) {
  int upload = 0;
  door_open_closed_counter = frame <= kHalfFrame ? 2 : closing ? 0
                                                               : 4;
  for (dung_cur_door_pos = 0; dung_cur_door_pos != kDoors * 2; dung_cur_door_pos += 2) {
    int door = dung_cur_door_pos >> 1;
    if (!Changes(door)) continue;
    Step(door, frame, jambs);
    upload = Dungeon_PrepOverlayDma_nextPrep(upload, dung_door_tilemap_address[door]);
    if (frame == kLastFrame) Land(door, closing);
  }
  dung_cur_door_pos -= 2;
  return upload != 0;
}

static void Finish(void) {
  submodule_index = 0;
  nmi_copy_packets_flag = 0;
}

bool GameHook_OperateShutters(void) {
  if (!IsOn()) return false;
  const int frame = ++door_animation_step_indicator;
  const bool closing = dung_flag_trapdoors_down != 0;
  const bool jambs = closing && (frame == kHalfFrame / 2 || frame == kLastFrame - 2);
  if (jambs || frame == kHalfFrame || frame == kLastFrame) {
    if (!DrawFrame(frame, closing, jambs)) Finish();
    else nmi_disable_core_updates = nmi_copy_packets_flag = 1;
  }
  if (BYTE(door_animation_step_indicator) == kGivesUp) Finish();
  return true;
}

static bool IsInTheWay(int door) {
  const int cell = dung_door_tilemap_address[door] >> 1;
  const int dx = (link_x_coord & 511) + 8 - ((cell & 63) * 8 + 16);
  const int dy = (link_y_coord & 511) + 16 - (((cell >> 6) & 63) * 8 + 16);
  const bool vertical = (dung_door_direction[door] & 2) == 0;
  return abs(vertical ? dx : dy) <= kAcross && abs(vertical ? dy : dx) <= kAlong;
}

bool GameHook_CloseShutters(void) {
  if (!IsOn()) return false;
  dung_flag_trapdoors_down = 1;
  dung_cur_door_pos = door_animation_step_indicator = 0;
  for (int door = 0; door < kDoors; door++) {
    if (!Changes(door) || !IsInTheWay(door)) continue;
    submodule_index = kSubmodule_Shutters;
    return true;
  }
  door_animation_step_indicator = kLastFrame - 1;
  GameHook_OperateShutters();  // the others still change their tiles and what stops Link
  submodule_index = 0;
  return true;
}
