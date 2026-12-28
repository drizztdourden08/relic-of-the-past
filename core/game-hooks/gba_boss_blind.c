/* @layer core-game-hooks @kind native */
#include "gba_boss.h"

#include "src/variables.h"
#include "src/load_gfx.h"
#include "src/misc.h"
#include "src/sprite.h"
#include "src/sprite_main.h"

/**
 * The thief boss of arena 0xEC, as the cartridge runs him (routines 0x080FF824, 0x08100028
 * and the three extra states of table 0x0817ADAC).
 *
 * He waits as a figure in the middle of the room until the player talks to him. The doors
 * then shut, the boss music starts and he appears. Every third counted hit he hides in his
 * robe and lets one more head loose than the time before: one, two, then three. While heads
 * are out the sword cannot hurt him. A head struck with the sword flies off, and a head that
 * flies into him counts as a hit. The sixth such head ends the fight, and nothing else does.
 *
 * The two counters live in the body's unused animation byte: the low half holds the heads
 * still out, the high half the heads that have hit him.
 */

enum {
  kTypeSelf = 0xce,
  kPartBody = 0,
  kPartHead = 2,
  kPartStruckHead = 3,
  kPartLaser = 0x80,
  kStateRetreat = 1,
  kStateInRobe = 6,
  kStateRerobe = 7,
  kStateWait = 8,
  kStateShutDoors = 9,
  kStateAppear = 10,
  kGraphicsBack = 9,
  kGraphicsRobe = 10,
  kGraphicsFigure = 0x15,
  kFigurePalette = 1,
  kEnginePalette = 1,
  kArenaPalette = 9,
  kHiddenY = 0xf0,
  kHeadEntryInRobe = 6,
  kTouchDamageClass = 6,
  kSwordProof = 0x40,
  kWideHitBox = 0x18,
  kHitCountFrame = 11,
  kHitRecoilTime = 15,
  kHitsPerRound = 3,
  kHitGuardTime = 0x30,
  kHitFlashTime = 0x60,
  kHeadHitFlash = 0xa0,
  kHeadSpawnStep = 0x30,
  kHeadsToWin = 6,
  kRoundHealth = 0x80,
  kRobeTime = 0xff,
  kWaitNoTouchTime = 0x10,
  kAppearTime = 0x60,
  kRetreatMoveTime = 0x40,
  kButtonA = 0x80,
  kTalkMessageCode = 0x1aa,
  kMessageCodeBias = 3,
  kBossMusic = 21,
  kDoorSubmodule = 5,
  kFollowerMaiden = 6,
  kSoundHit = 8,
  kSoundHitBoss = 0x21,
  kSoundBossDies = 0x22,
};

static const int8 kBarrierBox[4] = { 0, 0, 0x10, 0x18 };
static const int8 kTalkBox[4] = { -8, 0x10, 0x20, 0x10 };
static const uint8 kHeadEntry[10] = { 4, 4, 4, 5, 5, 0, 0, 0, 0, 0 };

static uint8 HeadsLeft(int body) {
  return sprite_anim_clock[body] & 0x0f;
}

static uint8 HeadHits(int body) {
  return sprite_anim_clock[body] >> 4;
}

static void SetCounters(int body, uint8 left, uint8 hits) {
  sprite_anim_clock[body] = (uint8)(hits << 4) | (left & 0x0f);
}

static void SetTouchDamage(int k) {
  sprite_bump_damage[k] = (sprite_bump_damage[k] & 0xf0) | kTouchDamageClass;
}

int GbaBoss_BlindBody(void) {
  for (int j = 0; j < 16; j++) {
    if (sprite_state[j] == 9 && sprite_type[j] == kTypeSelf && sprite_A[j] == kPartBody)
      return j;
  }
  return -1;
}

bool GbaBoss_BlindHeadHasHit(void) {
  int body = GbaBoss_BlindBody();
  return body >= 0 && HeadHits(body) != 0;
}

/** Whether the player's hit box overlaps a box given as x, y, width, height from the sprite. */
static bool PlayerInBox(int k, const int8 *box) {
  SpriteHitBox hb;
  uint16 x = Sprite_GetX(k) + box[0];
  uint16 y = Sprite_GetY(k) + box[1];
  Link_SetupHitBox(&hb);
  hb.r4_spr_xlo = (uint8)x;
  hb.r10_spr_xhi = x >> 8;
  hb.r5_spr_ylo = (uint8)y;
  hb.r11_spr_yhi = y >> 8;
  hb.r6_spr_xsize = box[2];
  hb.r7_spr_ysize = box[3];
  return CheckIfHitBoxesOverlap(&hb);
}

/** The figure's picture comes from the follower tiles, loaded as if the maiden followed. */
static void LoadFigureTiles(void) {
  uint8 follower = follower_indicator;
  follower_indicator = kFollowerMaiden;
  LoadFollowerGraphics();
  follower_indicator = follower;
}

static void KeepFigureTiles(void) {
  BYTE(dma_var6) = 0;
  BYTE(dma_var7) = 0xa0;
}

void GbaBoss_BlindPrep(int k) {
  sprite_state[k] = 9;
  sprite_anim_clock[k] = 0;
  sprite_delay_aux2[k] = 0x4f;
  sprite_C[k] = kStateWait;
  sprite_D[k] = 2;
  sprite_head_dir[k] = 4;
  sprite_graphics[k] = kGraphicsFigure;
  sprite_oam_flags[k] = kFigurePalette;
  sprite_ignore_projectile[k] = 2;
  sprite_y_lo[k] += 8;
  sprite_x_lo[k] += 8;
  SetTouchDamage(k);
  byte_7E0B69 = 0;
  LoadFigureTiles();
  KeepFigureTiles();
}

static void WaitForTalk(int k) {
  sprite_delay_aux4[k] = kWaitNoTouchTime;
  if (PlayerInBox(k, kBarrierBox))
    Sprite_HaltAllMovement();
  if (!PlayerInBox(k, kTalkBox) || !(filtered_joypad_L & kButtonA))
    return;
  Sprite_ShowMessageUnconditional(kTalkMessageCode - kMessageCodeBias);
  sprite_C[k] = kStateShutDoors;
}

static void ShutDoors(int k) {
  sprite_C[k] = kStateAppear;
  if (BYTE(dung_flag_trapdoors_down) == 0) {
    BYTE(dung_flag_trapdoors_down)++;
    BYTE(dung_cur_door_pos) = 0;
    BYTE(door_animation_step_indicator) = 0;
    submodule_index = kDoorSubmodule;
  }
  music_control = kBossMusic;
}

static void Appear(int k) {
  SpawnBossPoof(k);
  sprite_C[k] = kStateRetreat;
  sprite_delay_aux2[k] = kAppearTime;
  sprite_graphics[k] = kGraphicsBack;
  sprite_y_lo[k] -= 8;
  if (follower_indicator != 0)
    LoadFollowerGraphics();
}

static void RunIntro(int k) {
  sprite_obj_prio[k] |= 0x30;
  KeepFigureTiles();
  sprite_graphics[k] = kGraphicsFigure;
  sprite_oam_flags[k] = kFigurePalette;
  Blind_Draw(k);
  if (Sprite_ReturnIfInactive(k))
    return;
  if (sprite_C[k] == kStateWait)
    WaitForTalk(k);
  else if (sprite_C[k] == kStateShutDoors)
    ShutDoors(k);
  else
    Appear(k);
}

/**
 * He backs away to the top of the room after he appears. The base game checks touch damage
 * here with a fixed box below him, which is where the player stands after the talk, so the
 * cartridge leaves the whole check out in this arena.
 */
static void RunRetreat(int k) {
  sprite_obj_prio[k] |= 0x30;
  Blind_Draw(k);
  sprite_oam_flags[k] = kArenaPalette;
  if (Sprite_ReturnIfInactive(k))
    return;
  if (!(++sprite_subtype2[k] & 1))
    sprite_delay_main[k]++;
  byte_7E0B69++;
  sprite_x_hi[k] = HIBYTE(link_x_coord);
  sprite_y_hi[k] = HIBYTE(link_y_coord);
  sprite_graphics[k] = kGraphicsBack;
  if (sprite_delay_aux2[k] == 0) {
    sprite_C[k]++;
    sprite_delay_main[k] = 255;
    sprite_ignore_projectile[k] = 0;
    sprite_anim_clock[k] = 0;
  } else if (sprite_delay_aux2[k] < kRetreatMoveTime) {
    sprite_y_vel[k] = (uint8)-8;
    Sprite_MoveY(k);
  }
  Blind_Animate(k);
  sprite_head_dir[k] = 4;
}

int GbaBoss_BlindSpawnHead(int k, uint8 delay) {
  SpriteSpawnInfo info;
  int j = Sprite_SpawnDynamically(k, kTypeSelf, &info);
  if (j < 0)
    return j;
  Sprite_SetSpawnedCoordinates(j, &info);
  sprite_flags3[j] = 0x5b;
  sprite_oam_flags[j] = 5;
  sprite_defl_bits[j] = 0x84;
  sprite_A[j] = kPartHead;
  sprite_flags2[j] = 1;
  sprite_flags4[j] = 0;
  sprite_flags[j] = 0;
  sprite_z[j] = 23;
  sprite_y_lo[j] = 23 + info.r2_y;
  sprite_G[j] = (info.r0_x >> 7) & 1;
  sprite_anim_clock[j] = (info.r2_y >> 7) & 1;
  sprite_ai_state[j] = 0;
  sprite_delay_aux4[j] = kHitGuardTime;
  sprite_delay_main[j] = delay;
  SetTouchDamage(j);
  return j;
}

/** The third hit of a round: he hides in his robe and one more head than last time comes out. */
static void StartRound(int k) {
  uint8 round = ++sprite_limit_instance;
  uint8 out = 0;
  sprite_z_subpos[k] = 0;
  sprite_x_vel[k] = 0;
  sprite_y_vel[k] = 0;
  sprite_C[k] = kStateInRobe;
  sprite_delay_aux2[k] = kRobeTime;
  sprite_ignore_projectile[k] = 0xff;
  sprite_graphics[k] = kGraphicsRobe;
  for (uint8 i = 1; i <= round; i++) {
    if (GbaBoss_BlindSpawnHead(k, i * kHeadSpawnStep) >= 0)
      out++;
  }
  SetCounters(k, out, HeadHits(k));
}

static void CountHit(int k) {
  sprite_health[k] = kRoundHealth;
  sprite_give_damage[k] = 0;
  sprite_delay_aux4[k] = kHitGuardTime;
  if (++sprite_z_subpos[k] >= kHitsPerRound) {
    StartRound(k);
    return;
  }
  sprite_wallcoll[k] = 0x60;
  sprite_hit_timer[k] = kHitFlashTime;
  sprite_subtype[k] = 1;
}

static void StrengthenLasers(void) {
  for (int j = 0; j < 16; j++) {
    if (sprite_state[j] == 9 && sprite_type[j] == kTypeSelf && (sprite_A[j] & kPartLaser))
      SetTouchDamage(j);
  }
}

/**
 * The fight itself runs on the engine's routine. Around it: the sword is refused while heads
 * are out, a hit is counted here so that the third one never ends the fight, his own head is
 * hidden while the loose ones fly, and he keeps the arena's colours.
 */
static void RunFight(int k) {
  uint8 graphics = sprite_graphics[k];
  bool heads_out = HeadsLeft(k) != 0;
  bool counted = !Sprite_ReturnIfInactive(k) && sprite_F[k] == kHitCountFrame && sprite_delay_aux4[k] == 0;
  sprite_flags3[k] = heads_out ? sprite_flags3[k] | kSwordProof : sprite_flags3[k] & ~kSwordProof;
  if (counted)
    sprite_delay_aux4[k] = 1;
  Sprite_Blind_Blind_Blind(k);
  if (sprite_state[k] != 9)
    return;
  if (sprite_oam_flags[k] == kEnginePalette)
    sprite_oam_flags[k] = kArenaPalette;
  if (heads_out) {
    GetOamCurPtr()[graphics < 10 ? kHeadEntry[graphics] : kHeadEntryInRobe].y = kHiddenY;
    sprite_flags4[k] = (kSpriteInit_Flags4[kTypeSelf] & 0xe0) | kWideHitBox;
  }
  if (counted)
    CountHit(k);
  StrengthenLasers();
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
  uint8 left = HeadsLeft(body);
  uint8 hits = HeadHits(body) + 1;
  if (left != 0)
    left--;
  SetCounters(body, left, hits);
  sprite_x_recoil[body] = sprite_x_vel[head];
  sprite_y_recoil[body] = sprite_y_vel[head];
  if (left == 0)
    sprite_flags4[body] = kSpriteInit_Flags4[kTypeSelf];
  if (hits >= kHeadsToWin) {
    EndFight(body);
  } else {
    sprite_hit_timer[body] = kHeadHitFlash;
    sprite_F[body] = kHitRecoilTime;
    SpriteSfx_QueueSfx3WithPan(body, (sprite_flags[body] & 2) ? kSoundHitBoss : kSoundHit);
  }
  sprite_state[head] = 0;
}

/**
 * Run one sprite of the thief boss. Returns false for the parts the cartridge leaves as they
 * are (the puff of smoke and the eye beams), so the engine's routine runs them.
 */
bool GbaBoss_Blind(int k) {
  uint8 part = sprite_A[k];
  if (part == kPartHead) {
    GbaBoss_BlindHead(k);
  } else if (part == kPartStruckHead) {
    GbaBoss_BlindStruckHead(k);
  } else if (part != kPartBody) {
    return false;
  } else if (sprite_C[k] >= kStateWait) {
    RunIntro(k);
  } else if (sprite_C[k] == kStateRetreat) {
    RunRetreat(k);
  } else {
    RunFight(k);
  }
  return true;
}
