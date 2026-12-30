/* @layer core-game-hooks @kind native */
#include "game_hooks_internal.h"
#include "light_scene_price.h"
#include "sprite_replace.h"
#include "sprite_replace_table.h"

enum {
  kShelf = 0xbb,
  // The art of a good is 16 rows high; the price starts right below it or four rows further down.
  kPriceTop = 16,
  kPriceEnd = 40,
};

bool LightPrice_Is(const uint8 *owner, uint8 y) {
  if (owner[0] != kReplaceCast_Sprite || owner[1] != kShelf) return false;
  const int k = owner[3] & 15;
  const uint8 below = (uint8)(y - (uint8)(sprite_y_lo[k] - sprite_z[k] - BG2VOFS_copy2));
  return below >= kPriceTop && below < kPriceEnd;
}
