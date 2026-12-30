/* @layer core-game-hooks @kind native */
#include "gba_boss.h"
#include "gba_boss_blind_internal.h"
#include "enemies/enemy_numbers.h"

#include "src/variables.h"
#include "src/misc.h"
#include "src/sprite.h"
#include "src/sprite_main.h"

/**
 * The hits and the heads of the thief boss in arena 0xEC (routines 0x08101290 and 0x080FFDD8).
 *
 * Every third counted hit he hides in his robe and lets one more head loose than the time
 * before: one, two, then three. A head that flies into him counts as a hit. The sixth such head
 * ends the fight, and nothing else does.
 *
 * The two counters live in the body's unused animation byte: the low half holds the heads
 * still out, the high half the heads that have hit him.
 */

enum {
  kGraphicsRobe = 10,
  kTouchDamageClass = 6,
  kHitRecoilTime = 15,
  kHitsPerRound = 3,
  kHitFlashTime = 0x60,
  kHeadHitFlash = 0xa0,
  kHeadSpawnStep = 0x30,
  kHeadsToWin = 6,
  kRoundHealth = 0x80,
  kRobeTime = 0xff,
  kSoundHit = 8,
  kSoundHitBoss = 0x21,
  kSoundBossDies = 0x22,
};

uint8 GbaBlind_HeadsLeft(int body) {
  return sprite_anim_clock[body] & 0x0f;
}

static uint8 HeadHits(int body) {
  return sprite_anim_clock[body] >> 4;
}

static void SetCounters(int body, uint8 left, uint8 hits) {
  sprite_anim_clock[body] = (uint8)(hits << 4) | (left & 0x0f);
}

void GbaBlind_SetTouchDamage(int k) {
  sprite_bump_damage[k] = (sprite_bump_damage[k] & 0xf0) | kTouchDamageClass;
}

bool GbaBoss_BlindHeadHasHit(void) {
  int body = GbaBoss_BlindBody();
  return body >= 0 && HeadHits(body) != 0;
}

int GbaBoss_BlindSpawnHead(int k, uint8 delay) {
  SpriteSpawnInfo info;
  int j = Sprite_SpawnDynamically(k, kBlindType, &info);
  if (j < 0)
    return j;
  Sprite_SetSpawnedCoordinates(j, &info);
  sprite_flags3[j] = 0x5b;
  sprite_oam_flags[j] = 5;
  sprite_defl_bits[j] = 0x84;
  sprite_A[j] = kBlindPart_Head;
  sprite_flags2[j] = 1;
  sprite_flags4[j] = 0;
  sprite_flags[j] = 0;
  sprite_z[j] = 23;
  sprite_y_lo[j] = 23 + info.r2_y;
  sprite_G[j] = (info.r0_x >> 7) & 1;
  sprite_anim_clock[j] = (info.r2_y >> 7) & 1;
  sprite_ai_state[j] = 0;
  sprite_delay_aux4[j] = kBlindHitGuardTime;
  sprite_delay_main[j] = delay;
  GbaBlind_SetTouchDamage(j);
  return j;
}

/** The third hit of a round: he hides in his robe and one more head than last time comes out. */
static void StartRound(int k) {
  uint8 round = ++sprite_limit_instance;
  uint8 out = 0;
  sprite_z_subpos[k] = 0;
  sprite_x_vel[k] = 0;
  sprite_y_vel[k] = 0;
  sprite_C[k] = kBlind_InRobe;
  sprite_delay_aux2[k] = kRobeTime;
  sprite_ignore_projectile[k] = 0xff;
  sprite_graphics[k] = kGraphicsRobe;
  for (uint8 i = 1; i <= round; i++) {
    if (GbaBoss_BlindSpawnHead(k, i * kHeadSpawnStep) >= 0)
      out++;
  }
  SetCounters(k, out, HeadHits(k));
}

void GbaBlind_CountHit(int k) {
  sprite_health[k] = kRoundHealth;
  sprite_give_damage[k] = 0;
  sprite_delay_aux4[k] = kBlindHitGuardTime;
  sprite_z_subpos[k] += GameHook_BlowTaken(k, 1);
  if (sprite_z_subpos[k] >= kHitsPerRound) {
    StartRound(k);
    return;
  }
  sprite_wallcoll[k] = 0x60;
  sprite_hit_timer[k] = kHitFlashTime;
  sprite_subtype[k] = 1;
}

static void EndFight(int body) {
  uint8 current = cur_object_index;
  cur_object_index = body;
  Sprite_KillFriends();
  cur_object_index = current;
  sprite_state[body] = 4;
  sprite_A[body] = 0;
  sprite_delay_main[body] = 255;
  sprite_hit_timer[body] = 255;
  flag_block_link_menu++;
  SpriteSfx_QueueSfx3WithPan(body, kSoundBossDies);
}

/** A struck head reached him: it is used up, he flinches as from a sword hit, and it counts. */
void GbaBoss_BlindHeadHitsBody(int head, int body) {
  uint8 left = GbaBlind_HeadsLeft(body);
  uint8 hits = HeadHits(body) + 1;
  if (left != 0)
    left--;
  SetCounters(body, left, hits);
  sprite_x_recoil[body] = sprite_x_vel[head];
  sprite_y_recoil[body] = sprite_y_vel[head];
  if (left == 0)
    sprite_flags4[body] = kSpriteInit_Flags4[kBlindType];
  if (hits >= kHeadsToWin) {
    EndFight(body);
  } else {
    sprite_hit_timer[body] = kHeadHitFlash;
    sprite_F[body] = kHitRecoilTime;
    SpriteSfx_QueueSfx3WithPan(body, (sprite_flags[body] & 2) ? kSoundHitBoss : kSoundHit);
  }
  sprite_state[head] = 0;
}
