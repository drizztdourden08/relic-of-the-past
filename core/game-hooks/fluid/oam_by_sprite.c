/* @layer core-game-hooks @kind native */
#include "../game_hooks_internal.h"
#include "src/sprite.h"
#include "oam_by_sprite.h"

enum { kTurn = 256,
       kMiddle = 8,
       kHidden = 0xf0,
       kReach = 40,
       kBig = 2 };

static bool s_is_on;

void OamBySprite_Set(bool on) { s_is_on = on; }

// The number with the low byte |low| that lies nearest to |near|.
static int Nearest(int low, int near) {
  const int off = near - low + kTurn / 2;
  return low + (off >= 0 ? off / kTurn : -((kTurn - 1 - off) / kTurn)) * kTurn;
}

void GameHook_OamByItsSprite(OamEnt *oam, bool low_x) {
  if (!s_is_on) return;
  // An entry is hidden by a height that a sprite can also have.
  const int near = (int16)(cur_sprite_y - BG2VOFS_copy2) + kMiddle, y = Nearest(oam->y, near);
  if (oam->y != kHidden || abs(y - near) <= kReach) OamSetY(oam, (uint16)y);
  if (!low_x) return;
  const int x = Nearest(oam->x, (int16)(cur_sprite_x - BG2HOFS_copy2) + kMiddle);
  bytewise_extended_oam[oam - oam_buf] = (bytewise_extended_oam[oam - oam_buf] & kBig) | ((x >> 8) & 1);
  OamSetX(oam, (uint16)x);
}
