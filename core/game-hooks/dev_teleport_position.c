/* @layer core-game-hooks @kind native */
// Position check of the developer teleport. It asks the game's own tile detection
// (TileDetection_Execute, the routine Link's movement uses) about nine points of Link's
// 16 by 16 hitbox, on his layer, and refuses walls, slopes, door frames, pits, ledges,
// stairs, warp tiles and deep water without the Flippers. A refused position gets the
// nearest one that passes, searched in rings of one 8-pixel tile around it.
//
// The detection writes its findings into game RAM, so the whole RAM is saved before the
// search and put back after it: a check changes nothing.
#include "game_hooks_internal.h"
#include "dev_teleport.h"
#include "src/tile_detect.h"
#include <limits.h>

enum { kSideMargin = 8, kMaxRings = 64 };

static uint8 g_ram_copy[0x20000];

static const int8 kSampleX[3] = { 0, 8, 15 };
static const int8 kSampleY[3] = { 8, 16, 23 };

// Reason the hitbox at world position (ax, ay) cannot stand there, or 0.
static int ReasonAt(int ax, int ay) {
  TileDetect_ResetState();
  tiledetect_pit_tile = 0;
  for (int j = 0; j < 3; j++) {
    for (int i = 0; i < 3; i++) {
      uint16 x = (uint16)((ax + kSampleX[i]) & tilemap_location_calc_mask) >> 3;
      uint16 y = (uint16)((ay + kSampleY[j]) & tilemap_location_calc_mask);
      TileDetection_Execute(x, y, 1);
    }
  }
  if (R14 | R12) return kDevTpReason_Wall;
  if (tiledetect_pit_tile) return kDevTpReason_Pit;
  if (tiledetect_deepwater && !link_item_flippers) return kDevTpReason_DeepWater;
  if (tiledetect_vertical_ledge | detection_of_ledge_tiles_horiz_uphoriz | tiledetect_ledges_down_leftright)
    return kDevTpReason_Ledge;
  if (tiledetect_stair_tile | tiledetect_inroom_staircase | (tiledetect_thick_grass & 0xf0))
    return kDevTpReason_Trigger;
  return kDevTpReason_None;
}

static bool InBounds(const DevArea *a, int rx, int ry) {
  return rx >= kSideMargin && rx <= a->w - 16 - kSideMargin &&
         ry >= kSideMargin && ry <= a->h - 24 - kSideMargin;
}

static int ReasonIn(const DevArea *a, int rx, int ry) {
  if (!InBounds(a, rx, ry)) return kDevTpReason_OutOfBounds;
  return ReasonAt(a->ox + rx, a->oy + ry);
}

// Nearest position that passes, on the 8-pixel grid around (rx, ry) pulled inside the area.
static bool FindNearest(const DevArea *a, int rx, int ry, int *sx, int *sy) {
  int cx = clampi(rx, kSideMargin, a->w - 16 - kSideMargin);
  int cy = clampi(ry, kSideMargin, a->h - 24 - kSideMargin);
  for (int r = 0; r <= kMaxRings; r++) {
    int best = INT_MAX;
    for (int dy = -r; dy <= r; dy++) {
      for (int dx = -r; dx <= r; dx++) {
        bool on_ring = dx == -r || dx == r || dy == -r || dy == r;
        int d = dx * dx + dy * dy;
        if (!on_ring || d >= best) continue;
        if (ReasonIn(a, cx + dx * 8, cy + dy * 8) != kDevTpReason_None) continue;
        best = d;
        *sx = cx + dx * 8;
        *sy = cy + dy * 8;
      }
    }
    if (best != INT_MAX) return true;
  }
  return false;
}

// Checks the position (rx, ry), in pixels from the area's top-left corner, on |layer|
// (0 upper, 1 lower, -1 the layer Link is on). Returns the refusal reason, or 0. On a
// refusal the suggestion is the nearest position that passes, or -1 when none was found.
int DevTeleport_Validate(int rx, int ry, int layer, int *suggest_x, int *suggest_y) {
  DevArea a = DevTeleport_Area();
  memcpy(g_ram_copy, g_ram, sizeof(g_ram_copy));
  if (layer >= 0 && player_is_indoors) link_is_on_lower_level = (uint8)layer;
  int reason = ReasonIn(&a, rx, ry);
  *suggest_x = *suggest_y = -1;
  if (reason != kDevTpReason_None) FindNearest(&a, rx, ry, suggest_x, suggest_y);
  memcpy(g_ram, g_ram_copy, sizeof(g_ram_copy));
  return reason;
}

// Checks a position on the screen Link is on without moving him. 0 when Link can stand
// there, kDevTp_InvalidPosition with the reason and the nearest valid position in the
// result otherwise. Only kDevTpFlag_LayerUpper and kDevTpFlag_LayerLower are read.
EMSCRIPTEN_KEEPALIVE
int WasmDevCheckPosition(int x, int y, int flags) {
  if (!DevTeleport_Gate()) return kDevTp_GateClosed;
  int state = DevTeleport_Begin();
  if (state != kDevTp_Ok) return DevTeleport_Report(state);
  int sx, sy;
  int reason = DevTeleport_Validate(x, y, DevTeleport_LayerOf(flags), &sx, &sy);
  if (reason == kDevTpReason_None) return DevTeleport_Report(kDevTp_Ok);
  DevTeleport_NoteRefusal(reason, sx, sy);
  return DevTeleport_Report(kDevTp_InvalidPosition);
}
