/* @layer core-game-hooks @kind native */
// Many finds out of one hole, each with a throw of its own (ROM 0x080d08cc, bases 0x08174a40).
#include "ground_finds.h"

#include "src/misc.h"
#include "src/sprite.h"
#include "src/variables.h"

enum { kSpread = 31,
       kHalfSpread = 15,
       kRise = 24,
       kRiseSpread = 7,
       kStays = 255,
       kWait = 32 };

static const int8 kPushX[4] = {0, 0, -8, 8};
static const int8 kPushY[4] = {-8, 8, 0, 0};

static uint8 Throw(int8 push) {
  return (uint8)((GetRandomNumber() & kSpread) + push - kHalfSpread);
}

void Finds_Spray(const FindSpray *spray) {
  for (int i = 0; i < spray->count; i++) {
    SpriteSpawnInfo info;
    int k = Sprite_SpawnDynamically(0, spray->sprite, &info);
    if (k < 0) return;
    Sprite_SetX(k, spray->x);
    Sprite_SetY(k, spray->y);
    sprite_x_vel[k] = Throw(kPushX[spray->dir & 3]);
    sprite_y_vel[k] = Throw(kPushY[spray->dir & 3]);
    sprite_z_vel[k] = (GetRandomNumber() & kRiseSpread) + kRise;
    sprite_z[k] = 0;
    sprite_stunned[k] = kStays;
    sprite_delay_aux3[k] = sprite_delay_aux4[k] = kWait;
    sprite_floor[k] = link_is_on_lower_level;
  }
}
