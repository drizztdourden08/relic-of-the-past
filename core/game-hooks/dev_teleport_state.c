/* @layer core-game-hooks @kind native */
// Shared state of the developer teleport: the gate, the test for "the game is in normal
// play", the bounded frame runner that waits for a loader to finish, and the result
// buffer every teleport export fills so one call tells the caller where Link ended up.
//
// Result buffer (WasmDevTeleportResult), little-endian 16-bit fields:
//   0 code (signed)   2 frames run     4 x world px      6 y world px
//   8 x in area      10 y in area     12 suggested x    14 suggested y (0xffff = none)
//  16 refusal reason 18 lower layer   20 facing 0-3     22 module
//  24 submodule      26 indoors       28 screen or room 30 area width
//  32 area height    34 area origin x 36 area origin y  38 dark world
#include "game_hooks_internal.h"
#include "dev_teleport.h"

enum { kWaitCap = 3600 };

static uint8 g_result[40];
static int g_frames, g_reason, g_suggest_x, g_suggest_y;

// A round in the open world needs them too: it reads where Link is and puts a hider back.
bool DevTeleport_Gate(void) {
  return (g_wanted_gate_words[0] & kFeatures0_DeveloperTools) != 0 || OpenWorld_On(kOpenWorld_All);
}

// Modules that end by themselves in normal play: file load, the room and area loaders,
// the spotlight, the fall into a hole, the boss victory and mirror sequences.
static bool IsLoadModule(uint8 m) {
  return m == 5 || m == MODULE_PRE_DUNGEON || m == 8 || m == 10 || m == MODULE_SPOTLIGHT_CLOSE
      || m == MODULE_PIT_FALL_ENTRANCE || m == MODULE_SPOTLIGHT_OPEN || m == 19 || m == 21 || m == 22 || m == 24;
}

int DevTeleport_PlayState(void) {
  if (!DevTeleport_Gate()) return kDevTp_GateClosed;
  uint8 m = main_module_index;
  if (m == MODULE_MENU) return kDevTp_DialogOrMenu;
  if (m == 18) return kDevTp_LinkDead;
  bool play = m == MODULE_DUNGEON || m == MODULE_OVERWORLD || m == MODULE_OVERWORLD_SPECIAL_AREA;
  if (!play) return IsLoadModule(m) ? kDevTp_Transition : kDevTp_NoGame;
  if (DialogPresence_Active()) return kDevTp_DialogOrMenu;
  if (submodule_index != 0 || flag_unk1 != 0) return kDevTp_Transition;
  if (!link_health_current) return kDevTp_LinkDead;
  return kDevTp_Ok;
}

int DevTeleport_Begin(void) {
  g_frames = 0;
  g_reason = kDevTpReason_None;
  g_suggest_x = g_suggest_y = -1;
  return DevTeleport_PlayState();
}

void DevTeleport_CountFrame(void) {
  g_frames++;
}

// Runs frames with no input until the game is back in normal play. A state frames cannot
// clear (a dialogue the load opened, death, no game) is returned as it is.
int DevTeleport_RunUntilPlay(int max_frames) {
  for (int i = 0; i < max_frames; i++) {
    int state = DevTeleport_PlayState();
    if (state != kDevTp_Transition) return state;
    ZeldaRunFrame(0);
    g_frames++;
  }
  int state = DevTeleport_PlayState();
  return state == kDevTp_Transition ? kDevTp_LoadTimedOut : state;
}

static bool g_loading;

int DevTeleport_RunLoad(int max_frames) {
  g_loading = true;
  int state = DevTeleport_RunUntilPlay(max_frames);
  g_loading = false;
  return state;
}

bool DevTeleport_IsLoading(void) {
  return g_loading;
}

void DevTeleport_NoteRefusal(int reason, int suggest_x, int suggest_y) {
  g_reason = reason;
  g_suggest_x = suggest_x;
  g_suggest_y = suggest_y;
}

DevArea DevTeleport_Area(void) {
  DevArea a;
  if (player_is_indoors) {
    a.ox = (dungeon_room_index & 0xf) << 9;
    a.oy = ((dungeon_room_index >> 4) << 9) & 0xffff;
    a.w = a.h = 512;
  } else {
    a.ox = ow_scroll_vars0.xstart;
    a.oy = ow_scroll_vars0.ystart;
    a.w = (uint16)(ow_scroll_vars0.xend - ow_scroll_vars0.xstart) + 256;
    a.h = (uint16)(ow_scroll_vars0.yend - ow_scroll_vars0.ystart) + 226;
  }
  return a;
}

int DevTeleport_LayerOf(int flags) {
  if (flags & kDevTpFlag_LayerLower) return 1;
  if (flags & kDevTpFlag_LayerUpper) return 0;
  return -1;
}

int DevTeleport_Report(int code) {
  DevArea a = DevTeleport_Area();
  PutU16(g_result, 0, (uint16)code);
  PutU16(g_result, 2, (uint16)g_frames);
  PutU16(g_result, 4, link_x_coord);
  PutU16(g_result, 6, link_y_coord);
  PutU16(g_result, 8, (uint16)(link_x_coord - a.ox));
  PutU16(g_result, 10, (uint16)(link_y_coord - a.oy));
  PutU16(g_result, 12, (uint16)g_suggest_x);
  PutU16(g_result, 14, (uint16)g_suggest_y);
  PutU16(g_result, 16, (uint16)g_reason);
  PutU16(g_result, 18, link_is_on_lower_level);
  PutU16(g_result, 20, link_direction_facing >> 1);
  PutU16(g_result, 22, main_module_index);
  PutU16(g_result, 24, submodule_index);
  PutU16(g_result, 26, player_is_indoors);
  PutU16(g_result, 28, player_is_indoors ? dungeon_room_index : overworld_screen_index);
  PutU16(g_result, 30, (uint16)a.w);
  PutU16(g_result, 32, (uint16)a.h);
  PutU16(g_result, 34, (uint16)a.ox);
  PutU16(g_result, 36, (uint16)a.oy);
  PutU16(g_result, 38, savegame_is_darkworld ? 1 : 0);
  return code;
}

// 0 when a teleport can start now, else the code that says why not. Never runs a frame.
EMSCRIPTEN_KEEPALIVE
int WasmDevPlayState(void) {
  if (!DevTeleport_Gate()) return kDevTp_GateClosed;
  return DevTeleport_Report(DevTeleport_Begin());
}

// Runs up to |max_frames| frames with no input until the game is in normal play. The
// result's frame count says how many it took.
EMSCRIPTEN_KEEPALIVE
int WasmDevTeleportWait(int max_frames) {
  if (!DevTeleport_Gate()) return kDevTp_GateClosed;
  DevTeleport_Begin();
  return DevTeleport_Report(DevTeleport_RunUntilPlay(clampi(max_frames, 0, kWaitCap)));
}

// Address of the 40-byte result of the last WasmDev* teleport call, or 0 behind the gate.
EMSCRIPTEN_KEEPALIVE
int WasmDevTeleportResult(void) {
  return DevTeleport_Gate() ? (int)(uintptr_t)g_result : 0;
}
