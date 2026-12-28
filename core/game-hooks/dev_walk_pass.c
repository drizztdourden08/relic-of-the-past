/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "dev_walk.h"

enum { kStairCap = 400,
       kDoorCap = 128,
       kScrollX = 20,
       kScrollY = 48,
       kPitSubmodule = 7 };

static const int8 kStepX[4] = {0, 0, -1, 1};
static const int8 kStepY[4] = {-1, 1, 0, 0};

static int PassDoor(int dir) {
  link_x_coord += kStepX[dir] * kScrollX;
  link_y_coord += kStepY[dir] * kScrollY;
  SubtileTransitionCalculateLanding();
  for (int i = 0; i < kDoorCap; i++) {
    if (DungeonTransition_MoveLinkOutDoor()) return kDevWalk_Door;
  }
  return kDevWalk_None;
}

static int PassStairs(void) {
  for (int i = 0; i < kStairCap && submodule_index; i++)
    (submodule_index == 8 ? Module07_08_NorthIntraRoomStairs : Module07_10_SouthIntraRoomStairs)();
  return submodule_index ? kDevWalk_None : kDevWalk_Stairs;
}

int DevWalkPass_Take(int dir, DevWalkSpot *to) {
  uint8 submodule = submodule_index;
  if (player_is_indoors && submodule == 1) return PassDoor(dir);
  if (player_is_indoors && (submodule == 8 || submodule == 16)) return PassStairs();
  if (!player_is_indoors) return kDevWalk_Other;
  to->x = submodule == kPitSubmodule ? 0xffff : dungeon_room_index;
  return kDevWalk_Room;
}
