/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "calculation.h"
#include "dev_walk.h"
#include "src/player.h"
#include "src/overworld.h"
#include "src/tile_detect.h"
#include <stdlib.h>

enum { kRamBytes = 0x20000,
       kProbes = 9 };

static uint8 *g_base;
static bool g_dirty;
static const uint8 kProbeX[3] = {0, 8, 15};
static const uint8 kProbeY[3] = {8, 16, 23};

bool DevWalkSim_Open(void) {
  if (!g_base) g_base = malloc(kRamBytes);
  if (!g_base) return false;
  memcpy(g_base, g_ram, kRamBytes);
  g_dirty = false;
  // The table of the ground can be built on its first use, and memory taken in a calculation is lost at its end.
  GetMap16toMap8Table();
  return Calculation_Open();
}

void DevWalkSim_MarkDirty(void) {
  g_dirty = true;
}

void DevWalkSim_Rewind(void) {
  if (g_dirty) memcpy(g_ram, g_base, kRamBytes);
  g_dirty = false;
}

void DevWalkSim_Close(void) {
  Calculation_Close();
}

static int ProbedCell(void) {
  if (R14 & 0x10) return kDevWalkCell_Doorway;
  if (R12) return kDevWalkCell_Slope;
  if (R14 & 1) return kDevWalkCell_Wall;
  if (tiledetect_pit_tile) return kDevWalkCell_Pit;
  if (tiledetect_vertical_ledge | detection_of_ledge_tiles_horiz_uphoriz | tiledetect_ledges_down_leftright)
    return kDevWalkCell_Ledge;
  if (tiledetect_deepwater) return link_item_flippers ? kDevWalkCell_Swim : kDevWalkCell_DeepWater;
  if (tiledetect_thick_grass & 0xf0) return kDevWalkCell_Trigger;
  return tiledetect_stair_tile | tiledetect_inroom_staircase ? kDevWalkCell_Stairs : kDevWalkCell_Free;
}

int DevWalkSim_CellAt(uint16 x, uint16 y, int layer) {
  DevWalkSim_Rewind();
  uint8 was_layer = link_is_on_lower_level;
  link_is_on_lower_level = (uint8)layer;
  TileDetect_ResetState();
  for (int i = 0; i < kProbes; i++) {
    uint16 probe_x = (uint16)((x + kProbeX[i % 3]) & tilemap_location_calc_mask) >> 3;
    TileDetection_Execute(probe_x, (uint16)((y + kProbeY[i / 3]) & tilemap_location_calc_mask), 1);
  }
  link_is_on_lower_level = was_layer;
  return ProbedCell();
}

bool DevWalkSim_IsSpecialTile(uint16 x, uint16 y) {
  static const uint16 kTiles[5] = {0x105, 0x1e4, 0xad, 0xb9, 0x17c};
  uint16 screen = overworld_screen_index;
  if (screen != 0 && screen != 0x0f && screen != 0x2d && screen < 0x80) return false;
  uint16 was_x = link_x_coord, was_y = link_y_coord;
  link_x_coord = x;
  link_y_coord = y;
  uint16 tile = Overworld_GetMap16OfLink_Mult8()[0] & 0x1ff;
  link_x_coord = was_x;
  link_y_coord = was_y;
  for (int i = 0; i < 5; i++)
    if (kTiles[i] == tile) return true;
  return false;
}
