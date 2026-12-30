/* @layer core-game-hooks @kind native */
#ifndef DEV_WALK_H
#define DEV_WALK_H

#include "src/types.h"
#include "dev_teleport.h"

enum {
  kDevWalk_None = 0,
  kDevWalk_Step = 1,
  kDevWalk_Hop = 2,
  kDevWalk_Stairs = 3,
  kDevWalk_Door = 4,
  kDevWalk_Room = 8,
  kDevWalk_Pit = 9,
  kDevWalk_Edge = 10,
  kDevWalk_Warp = 11,
  kDevWalk_Other = 12,
  kDevWalk_Leave = 13,
};

enum {
  kDevWalkCell_Free = 0,
  kDevWalkCell_OutOfBounds = 1,
  kDevWalkCell_Wall = 2,
  kDevWalkCell_Pit = 3,
  kDevWalkCell_DeepWater = 4,
  kDevWalkCell_Ledge = 5,
  kDevWalkCell_Trigger = 6,
  kDevWalkCell_Slope = 7,
  kDevWalkCell_Doorway = 8,
  kDevWalkCell_Swim = 9,
  kDevWalkCell_Stairs = 10,
  kDevWalkCell_Void = 11,
  kDevWalkCell_Pending = 12,
};

enum { kDevWalkBack = 0x1ff };

enum { kDevWalkSpan = 128,
       kDevWalkFloorCells = kDevWalkSpan * kDevWalkSpan };

typedef struct {
  uint16 x, y;
  uint8 layer, doorway, swims, fell;
} DevWalkSpot;

// What runs between Open and Close is a calculation (calculation.h): Close puts every variable of the core
// back, so the answer has to stand in its own memory before that.
bool DevWalkSim_Open(void);
void DevWalkSim_Close(void);
void DevWalkSim_MarkDirty(void);
void DevWalkSim_Rewind(void);
int DevWalkSim_CellAt(uint16 x, uint16 y, int layer);
DevWalkSpot DevWalkSim_Here(void);
bool DevWalkSim_IsSpecialTile(uint16 x, uint16 y);
uint16 DevWalkSim_Goal(const DevWalkSpot *from, int dir);
int DevWalkPass_Take(int dir, DevWalkSpot *to);
bool DevWalkGrid_Allocate(void);
void DevWalkGrid_Fill(const DevArea *area);
// Every spot he can walk to from where he stands, or NULL without a game. No gate: the callers have theirs.
const uint8 *DevWalkField_Build(void);
const uint8 *DevWalkGrid_Bytes(void);
int DevWalkSim_Edge(const DevWalkSpot *from, int dir, DevWalkSpot *to);

#endif // DEV_WALK_H
