/* @layer core-game-hooks @kind native */
// How an enemy that a mod brings along walks and fights (mod_people.h says what it is).
//
// It stays, wanders or follows the player once he is near on its floor. A wall stops it. The harm it does by
// touch and the blows it takes go through the game's own checks.
#include "../game_hooks_internal.h"
#include "mod_enemy.h"
#include "src/sprite.h"

enum { kFacesDown = 2,
       kSeesPlayer = 112,
       kAimEvery = 16 };

static bool SeesPlayer(int k) {
  int dx = (int16)(link_x_coord - Sprite_GetX(k)), dy = (int16)(link_y_coord - Sprite_GetY(k));
  return abs(dx) < kSeesPlayer && abs(dy) < kSeesPlayer && link_is_on_lower_level == sprite_floor[k];
}

static void Wander(int k, const ModPerson *p) {
  static const int8 kAcross[4] = {1, -1, 0, 0}, kDown[4] = {0, 0, 1, -1};
  if (sprite_delay_main[k] != 0) return;
  uint8 roll = GetRandomNumber();
  bool walks = (roll & 0x30) != 0;
  sprite_delay_main[k] = 32 + (roll & 0x3f);
  sprite_x_vel[k] = walks ? (uint8)(kAcross[roll & 3] * p->speed) : 0;
  sprite_y_vel[k] = walks ? (uint8)(kDown[roll & 3] * p->speed) : 0;
}

static void FaceTheWay(int k) {
  int across = (int8)sprite_x_vel[k], down = (int8)sprite_y_vel[k];
  if ((across | down) == 0) return;
  sprite_D[k] = abs(across) >= abs(down) ? across < 0 : kFacesDown + (down < 0);
}

void ModEnemy_Move(int k, const ModPerson *p) {
  if (Sprite_ReturnIfRecoiling(k)) return;
  Sprite_CheckDamageToAndFromLink(k);
  if (p->kind == kEnemy_Follows && SeesPlayer(k)) {
    if ((frame_counter + k) % kAimEvery == 0) Sprite_ApplySpeedTowardsLink(k, p->speed);
  } else if (p->kind != kEnemy_Stays) {
    Wander(k, p);
  }
  FaceTheWay(k);
  Sprite_MoveXY(k);
  if (Sprite_CheckTileCollision(k)) sprite_x_vel[k] = sprite_y_vel[k] = 0;
}
