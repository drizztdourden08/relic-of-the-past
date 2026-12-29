/* @layer core-game-hooks @kind native */
/**
 * The swarm a copy of the moth boss leaves behind (routines 0x080FEE94 and 0x080FEA04).
 *
 * A struck copy does not fall. It bursts in a puff and four bees fly out, slow at first and with
 * a hard sting. After 0xd8 frames they turn back to the boss and are gone when they reach her
 * (0x080D01AE).
 */
#include "gba_boss.h"

#include "src/variables.h"
#include "src/sprite.h"
#include "src/sprite_main.h"

enum {
  kTypeMoth = 0x88,
  kTypeBee = 0x79,
  kBossFlag = 2,
  kBees = 4,
  kBeeInitTime = 0x20,
  kBeeTouchDamage = 5,
  kBeeHuntTime = 0xd8,
  kBeeReturnSpeed = 0x18,
  kBossSlot = 0,
  kReachedBoss = 0x18,
  kSlowerBy = 4,
};

static void SpawnBee(int k) {
  SpriteSpawnInfo info;
  int j = Sprite_SpawnDynamically(k, kTypeBee, &info);
  if (j < 0)
    return;
  Sprite_SetSpawnedCoordinates(j, &info);
  InitializeSpawnedBee(j);
  sprite_delay_aux1[j] = kBeeHuntTime;
  sprite_head_dir[j] = 0;
  sprite_A[j] = kBeeInitTime;
  sprite_bump_damage[j] = (sprite_bump_damage[j] & 0xf0) | kBeeTouchDamage;
  sprite_defl_bits[j] &= ~2;
  sprite_x_vel[j] = (int8)sprite_x_vel[j] / kSlowerBy;
  sprite_y_vel[j] = (int8)sprite_y_vel[j] / kSlowerBy;
}

bool GbaAlttp_BossCopyBursts(int k) {
  if (GbaBoss_ArenaRoom() != kGbaBossRoomMothula || sprite_type[k] != kTypeMoth || sprite_flags[k] & kBossFlag)
    return false;
  sprite_hit_timer[k] = 0;
  for (int i = 0; i < kBees; i++)
    SpawnBee(k);
  Sprite_SpawnSuperficialBombBlast(k);
  sprite_state[k] = 0;
  return true;
}

bool GbaAlttp_BossBeeIsHome(int k) {
  if (GbaBoss_ArenaRoom() != kGbaBossRoomMothula || sprite_delay_aux1[k])
    return false;
  uint16 x = Sprite_GetX(kBossSlot), y = Sprite_GetY(kBossSlot) - sprite_z[kBossSlot];
  ProjectSpeedRet pt = Sprite_ProjectSpeedTowardsLocation(k, x, y, kBeeReturnSpeed);
  sprite_x_vel[k] = pt.x;
  sprite_y_vel[k] = pt.y;
  if ((uint16)(Sprite_GetX(k) - x) >= kReachedBoss || (uint16)(Sprite_GetY(k) - y) >= kReachedBoss)
    return false;
  sprite_state[k] = 0;
  return true;
}
