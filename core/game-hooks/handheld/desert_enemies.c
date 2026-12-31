/* @layer core-game-hooks @kind native */
// The sand men of the desert come sooner and more often.
//
// Three differences in their steps (0x080ea310), all of them in the waiting:
//   - they look for the player seven frames of eight, the original one of eight (0x080ea064);
//   - the distance is compared with its sign, so a player far to the left or far above counts as near;
//   - they lie in wait again at once, the original rests 16 frames first (0x080ea394).
#include "handheld.h"
#include "world.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"

enum {
  kState_Return = 0,
  kState_Wait = 1,
  kState_Emerge = 2,
  kEmergeFrames = 31,
  kNear = 0x30,
  kLookEvery = 7,
};

static bool ComesFor(uint16 player, uint16 own) {
  return (int16)(player - own + kNear) < kNear * 2;
}

bool GameHook_SandManIsEager(int k) {
  if (!Handheld(kHandheld_DesertEnemies) || sprite_ai_state[k] > kState_Wait) return false;
  if (sprite_ai_state[k] == kState_Return) {
    sprite_delay_main[k] = 0;
    return false;
  }
  if (((k ^ frame_counter) & kLookEvery) != 0 && ComesFor(link_x_coord, cur_sprite_x) && ComesFor(link_y_coord, cur_sprite_y)) {
    sprite_ai_state[k] = kState_Emerge;
    sprite_delay_main[k] = kEmergeFrames;
  }
  return true;
}
