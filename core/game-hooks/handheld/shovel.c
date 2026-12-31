/* @layer core-game-hooks @kind native */
/**
 * The Shovel in all four directions.
 *
 * The original game always digs to the side: facing up or down, it digs to the right. The handheld has
 * a point for each direction (ROM 0x0816818c and 0x081681e4), a clod that flies the same way (0x0817f8c2)
 * and throws what it finds up or down out of the hole (0x080a24e0).
 */
#include "shovel.h"
#include "tool_reach.h"

#include "src/sprite.h"
#include "src/variables.h"

enum { kItem_Shovel = 2, kFacing_Down = 2, kThrow = 22, kTileMask = 0xf };

typedef struct Offset {
  int8 x, y;
} Offset;

static const Offset kHole[2] = {{8, -2}, {8, 22}};
static const Offset kClod[2][2] = {{{0, -6}, {-24, 2}}, {{0, 20}, {-26, 2}}};
// Where the original draws a clod to the right.
static const Offset kClodRight[2] = {{13, 18}, {-11, -9}};

bool Handheld_DigsUpOrDown(void) {
  return link_direction_facing <= kFacing_Down && Handheld(kHandheld_ShovelAllWays) != 0;
}

void GameHook_ShovelPoint(uint8 item, uint16 *x, uint16 *y) {
  if (item != kItem_Shovel || !Handheld_DigsUpOrDown())
    return;
  Offset hole = kHole[link_direction_facing >> 1];
  *x = ((link_x_coord + hole.x) & tilemap_location_calc_mask) >> 3;
  *y = (link_y_coord + hole.y) & tilemap_location_calc_mask;
}

void GameHook_ShovelDirtAt(int step, Point16U *at) {
  if (!Handheld_DigsUpOrDown())
    return;
  Offset clod = kClod[link_direction_facing >> 1][step & 1], right = kClodRight[step & 1];
  at->x += clod.x - right.x;
  at->y += clod.y - right.y;
}

void GameHook_ShovelThrows(int k) {
  if (!Handheld_DigsUpOrDown())
    return;
  Offset hole = kHole[link_direction_facing >> 1];
  sprite_x_vel[k] = 0;
  sprite_y_vel[k] = link_direction_facing == 0 ? -kThrow : kThrow;
  Sprite_SetX(k, (link_x_coord + hole.x) & ~kTileMask);
  Sprite_SetY(k, (link_y_coord + hole.y) & ~kTileMask);
}
