/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "dev_teleport.h"
#include "dev_walk.h"
#include <stdlib.h>

enum { kNodeCap = 0x7fff,
       kSimCap = 6000,
       kNoNode = 0xffff,
       kHeadBytes = 8,
       kFallenFlag = 8,
       kNearPx = 8,
       kFarPx = 24,
       kFarLowPx = 32,
       kIndexCells = kDevWalkFloorCells * 2,
       kUnknown = -1 };

typedef struct {
  uint16 x, y;
  uint8 layer, flags;
  uint16 steps, to[4];
  uint8 kind[4];
} DevWalkNode;

static uint8 *g_field;
static DevWalkNode *g_nodes;
static uint16 *g_index;
static int g_count, g_sims;
static DevArea g_area;

static bool Allocate(void) {
  if (g_field) return true;
  g_field = malloc(kHeadBytes + kNodeCap * sizeof(DevWalkNode));
  g_index = malloc(kIndexCells * sizeof(uint16));
  if (g_field) g_nodes = (DevWalkNode *)(g_field + kHeadBytes);
  return g_field && g_index;
}

static int CellIndex(uint16 x, uint16 y, int layer) {
  int col = ((int16)(x - g_area.ox) + 4) >> 3, row = ((int16)(y - g_area.oy) + 12) >> 3;
  if (col < 0 || col >= kDevWalkSpan || row < 0 || row >= kDevWalkSpan) return -1;
  return layer * kDevWalkFloorCells + row * kDevWalkSpan + col;
}

static int AddNode(const DevWalkSpot *spot, uint16 steps) {
  int cell = CellIndex(spot->x, spot->y, spot->layer);
  if (cell < 0) return kNoNode;
  if (g_index[cell] != kNoNode) return g_index[cell];
  if (g_count >= kNodeCap) return kNoNode;
  DevWalkNode *node = &g_nodes[g_count];
  node->x = spot->x;
  node->y = spot->y;
  node->layer = spot->layer;
  node->flags = spot->doorway | spot->swims << 2;
  node->steps = steps;
  g_index[cell] = (uint16)g_count;
  return g_count++;
}

static int AddFallen(const DevWalkSpot *spot, uint16 steps) {
  if (g_count >= kNodeCap) return kNoNode;
  DevWalkNode node = {spot->x, spot->y, spot->layer, kFallenFlag, steps, {kNoNode, kNoNode, kNoNode, kNoNode}, {0, 0, 0, 0}};
  g_nodes[g_count] = node;
  return g_count++;
}

static bool IsPastArea(uint16 x, uint16 y) {
  int rx = (int16)(x - g_area.ox), ry = (int16)(y - g_area.oy);
  return !player_is_indoors && (rx <= 0 || ry <= 0 || rx >= g_area.w - kFarPx || ry >= g_area.h - kFarPx);
}

static bool IsInner(uint16 x, uint16 y) {
  int rx = (int16)(x - g_area.ox), ry = (int16)(y - g_area.oy);
  return rx >= kNearPx && ry >= kNearPx && rx <= g_area.w - kFarPx && ry < g_area.h - kFarLowPx - 4;
}

static int StepKind(const DevWalkSpot *from, const DevWalkSpot *to, int cell) {
  if (from->doorway || (player_is_indoors && !IsInner(to->x, to->y))) return kUnknown;
  if (cell == kDevWalkCell_Swim && from->swims) return kDevWalk_Step;
  if (cell != kDevWalkCell_Free || from->swims) return kUnknown;
  return DevWalkSim_CellAt(from->x, from->y, from->layer) == kDevWalkCell_Free ? kDevWalk_Step : kUnknown;
}

// The frame of a door counts as wall, and on the threshold he stands in it. There only the walk itself can
// tell where he gets.
static bool StandsInWall(const DevWalkSpot *from) {
  return DevWalkSim_CellAt(from->x, from->y, from->layer) == kDevWalkCell_Wall;
}

static int PlainKind(const DevWalkSpot *from, const DevWalkSpot *to, int cell) {
  if (cell == kDevWalkCell_Wall) return StandsInWall(from) ? kUnknown : kDevWalk_None;
  if (cell == kDevWalkCell_DeepWater) return kDevWalk_None;
  if (!player_is_indoors && DevWalkSim_IsSpecialTile(to->x, to->y)) return kUnknown;
  if (IsPastArea(to->x, to->y)) return kDevWalk_Edge;
  if (cell == kDevWalkCell_Pit) return kDevWalk_Pit;
  if (cell == kDevWalkCell_Trigger) return kDevWalk_Warp;
  return StepKind(from, to, cell);
}

static int EdgeFrom(const DevWalkSpot *from, int dir, DevWalkSpot *to) {
  *to = *from;
  to->doorway = to->fell = 0;
  *(dir < 2 ? &to->y : &to->x) = DevWalkSim_Goal(from, dir);
  int plain = PlainKind(from, to, DevWalkSim_CellAt(to->x, to->y, to->layer));
  if (plain != kUnknown) return plain;
  if (++g_sims > kSimCap) return kDevWalk_None;
  return DevWalkSim_Edge(from, dir, to);
}

static void Align(DevWalkSpot *spot) {
  uint16 x = (spot->x + 4) & ~7, y = (spot->y + 4) & ~7;
  if (spot->doorway || IsPastArea(x, y) || (x == spot->x && y == spot->y)) return;
  if (DevWalkSim_CellAt(x, y, spot->layer) != (spot->swims ? kDevWalkCell_Swim : kDevWalkCell_Free)) return;
  spot->x = x;
  spot->y = y;
}

static void Expand(int at) {
  DevWalkNode *node = &g_nodes[at];
  if (node->flags & kFallenFlag) return;
  DevWalkSpot from = {node->x, node->y, node->layer, node->flags & 3, node->flags >> 2 & 1, 0};
  for (int dir = 0; dir < 4; dir++) {
    DevWalkSpot to;
    int kind = EdgeFrom(&from, dir, &to);
    node->kind[dir] = (uint8)kind;
    node->to[dir] = kNoNode;
    if (kind == kDevWalk_Room) node->to[dir] = to.x;
    if (kind == kDevWalk_Pit && to.fell) node->to[dir] = (uint16)AddFallen(&to, node->steps + 1);
    if (kind == kDevWalk_None || kind >= kDevWalk_Room) continue;
    Align(&to);
    node->to[dir] = (uint16)AddNode(&to, node->steps + 1);
    if (node->to[dir] == kNoNode) node->kind[dir] = kDevWalk_None;
  }
}

const uint8 *DevWalkField_Build(void) {
  if (DevTeleport_PlayState() == kDevTp_NoGame) return NULL;
  if (!Allocate() || !DevWalkGrid_Allocate() || !DevWalkSim_Open()) return NULL;
  g_area = DevTeleport_Area();
  g_count = g_sims = 0;
  memset(g_index, 0xff, kIndexCells * sizeof(uint16));
  DevWalkSpot here = DevWalkSim_Here();
  // A step ends on the grid. From between two points of it the first step would pass over the nearer one,
  // and in front of a wall that one is the only place he gets to.
  Align(&here);
  AddNode(&here, 0);
  for (int at = 0; at < g_count; at++) Expand(at);
  DevWalkGrid_Fill(&g_area);
  PutU16(g_field, 0, (uint16)g_count);
  PutU16(g_field, 2, (uint16)g_area.ox);
  PutU16(g_field, 4, (uint16)g_area.oy);
  PutU16(g_field, 6, (uint16)g_sims);
  DevWalkSim_Close();
  return g_field;
}

EMSCRIPTEN_KEEPALIVE
int WasmDevWalkField(void) {
  return DevTeleport_Gate() ? (int)(uintptr_t)DevWalkField_Build() : 0;
}
