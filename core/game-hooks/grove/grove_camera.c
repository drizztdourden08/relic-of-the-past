/* @layer core-game-hooks @kind native */
// The view during a game: it glides to the middle of the clearing, stays there however Link moves, and
// glides back to him afterwards. Every pixel goes through the game's own camera step, which keeps the
// scroll thresholds and the map rows in step.
#include "grove_internal.h"

enum {
  kLightX = kGrove_OriginX + 120,
  kLightY = kGrove_OriginY + 153,
  kDarkX = kGrove_OriginX + 120,
  kDarkY = kGrove_OriginY + 176,
  kStep = 2,        // pixels a frame
  kAxisX = 0,       // the arguments of the vendored step
  kAxisY = 6,
  kEdgeTop = 0,
  kEdgeBottom = 2,
  kEdgeLeft = 4,
  kEdgeRight = 6,
  kThresholdY = 0,
  kThresholdX = 4,
};

int OverworldCameraBoundaryCheck(int axis, int edge, int step, int threshold);  // overworld.c

enum { kCamera_Free,
       kCamera_Hold,
       kCamera_Return };

static int StepX(int way) { return OverworldCameraBoundaryCheck(kAxisX, way < 0 ? kEdgeLeft : kEdgeRight, way, kThresholdX); }
static int StepY(int way) { return OverworldCameraBoundaryCheck(kAxisY, way < 0 ? kEdgeTop : kEdgeBottom, way, kThresholdY); }

static int Way(int from, int to) { return from == to ? 0 : from < to ? 1
                                                                     : -1; }

// Which way the view has to go for Link to stand between its two thresholds again.
static int WayToLink(uint16 at, uint16 low, uint16 high) { return at < high ? -1 : at > low ? 1
                                                                                            : 0; }

static bool Playing(void) { return g_grove->phase >= kGrove_Ready; }

bool GameHook_GroveCamera(void) {
  if (g_ram[kRam_GroveGames] == 0 || g_grove->host > 15 || !Grove_IsHost(g_grove->host)) return false;
  if (Playing()) g_grove->camera = kCamera_Hold;
  else if (g_grove->camera == kCamera_Hold) g_grove->camera = kCamera_Return;
  if (g_grove->camera == kCamera_Free) return false;
  int moved_x = 0, moved_y = 0;
  for (int i = 0; i < kStep; i++) {
    bool hold = g_grove->camera == kCamera_Hold;
    int x = hold ? Way(BG2HOFS_copy2, Grove_InDark() ? kDarkX : kLightX) : WayToLink(link_x_coord + 8, camera_x_coord_scroll_low, camera_x_coord_scroll_hi);
    int y = hold ? Way(BG2VOFS_copy2, Grove_InDark() ? kDarkY : kLightY) : WayToLink(link_y_coord + 12, camera_y_coord_scroll_low, camera_y_coord_scroll_hi);
    int step_x = x ? StepX(x) : 0, step_y = y ? StepY(y) : 0;
    if (!hold && step_x == 0 && step_y == 0) g_grove->camera = kCamera_Free;
    moved_x += step_x;
    moved_y += step_y;
  }
  WORD(byte_7E069E[0]) = (uint16)moved_y;
  WORD(byte_7E069E[1]) = (uint16)moved_x;
  return true;
}
