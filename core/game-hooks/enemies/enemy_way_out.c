/* @layer core-game-hooks @kind native */
// An enemy that looks for a free side to walk to, and has none.
//
// The Kodongo turns from side to side until one of the four is free, all within one frame. The cartridge puts him
// only where one is, and so does a seed. A mod's room can wall him in. With all four sides blocked the answers
// never change within the frame, so the search would never end and the game would stand still.
//
// So the search ends after the fourth blocked side in a row. He stays where he is, still without a way, and looks
// again in the next frame. As long as one side is free nothing here has a say, and the search is the original's.
#include "../game_hooks_internal.h"
#include "enemy_way_out.h"

enum { kSides = 4,
       kLooksForAWay = 0 };

static int s_enemy = -1, s_blocked;

bool GameHook_NoSideFree(int k) {
  if (s_enemy != k) s_enemy = k, s_blocked = 0;
  if (++s_blocked < kSides) return false;
  s_enemy = -1;
  sprite_ai_state[k] = kLooksForAWay;
  return true;
}

void EnemyWayOut_FrameEnd(void) { s_enemy = -1; }
