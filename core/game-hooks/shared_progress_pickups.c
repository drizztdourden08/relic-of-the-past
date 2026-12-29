/* @layer core-game-hooks @kind native */
// An item lying on the ground here that a partner has taken. The game looks at the flag only when it starts
// the item, so one that already lies there would stay and could be taken a second time.
#include "game_hooks_internal.h"
#include "shared_progress.h"

enum {
  kHeartContainer = 0xea,
  kHeartPiece = 0xeb,
  kSprites = 16,
};

bool SharedPickup_Remove(int half) {
  for (int k = 0; k < kSprites; k++) {
    if (sprite_state[k] == 0 || (sprite_type[k] != kHeartPiece && sprite_type[k] != kHeartContainer)) continue;
    if (half >= 0 && (sprite_x_hi[k] & 1) != half) continue;
    sprite_state[k] = 0;
    return true;
  }
  return false;
}
