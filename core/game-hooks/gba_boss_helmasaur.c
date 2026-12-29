/* @layer core-game-hooks @kind native */
#include "gba_boss.h"

#include "src/variables.h"
#include "src/misc.h"
#include "src/sprite.h"
#include "src/sprite_main.h"

/**
 * The armoured boss of arena 0x69, as the cartridge runs it (routine 0x080FB8E0).
 *
 * Its differences from the engine's routine: four times the health, the hardest touch damage,
 * a mask that grows back once late in the fight, small enemies instead of the fireball while
 * the mask is off, and a faster walk when its health is low.
 */

enum {
  kTypeBlast = 0x4a,
  kTypeMiniEnemy = 0x13,
  kTypeSelf = 0x92,
  kMaskOff = 3,
  kDebrisMarker = 128,
  kDebrisPaletteEngine = 13,
  kDebrisPaletteArena = 11,
  kMiniMaxSlot = 13,
  kMiniOffsetY = 0x1c,
  kMiniTouchDamage = 6,
  kMiniPalette = 9,
  kLowHealth = 0x20,
  kFastStep = 1,
  kLastStandHealth = 12,
  kSpawnTimeFirst = 0x40,
  kSpawnTimeSecond = 0x20,
  kTailSwingTime = 0x60,
  kBlastCount = 3,
  kTouchDamageClass = 7,
  kBodyPalette = 6,
};

static uint8 TableByte(int table, int index, uint8 fallback) {
  MemBlk blk = GbaBoss_Table(table);
  if (blk.ptr == NULL || blk.size == 0)
    return fallback;
  return blk.ptr[index < (int)blk.size ? index : (int)blk.size - 1];
}

/** The three blasts of the growing mask stay on the boss while he walks. */
static void PinBlasts(int k) {
  int n = 0;
  for (int j = 0; j < 16 && n < kBlastCount; j++) {
    if (sprite_state[j] == 0 || sprite_type[j] != kTypeBlast)
      continue;
    Sprite_SetX(j, Sprite_GetX(k) + (int8)TableByte(kGbaBossTableBlastX, n, 0));
    Sprite_SetY(j, Sprite_GetY(k) + (int8)TableByte(kGbaBossTableBlastY, n, 0));
    sprite_z[j] = sprite_z[k];
    n++;
  }
}

/** The cartridge draws the mask's pieces with another palette than the engine. */
static void RecolorDebris(void) {
  for (int j = 0; j < 16; j++) {
    if (sprite_state[j] != 0 && sprite_type[j] == kTypeSelf && sprite_C[j] == kDebrisMarker && (sprite_oam_flags[j] & 0xf) == kDebrisPaletteEngine)
      sprite_oam_flags[j] = (sprite_oam_flags[j] & 0xf0) | kDebrisPaletteArena;
  }
}

static void RegrowMask(int k) {
  for (int i = 0; i < kBlastCount; i++)
    Sprite_SpawnSuperficialBombBlast(k);
  PinBlasts(k);
  sprite_health[k] &= 0xfc;
}

/** The mask's stage follows the boss's health through the cartridge's table at 0x0817A719. */
static void UpdateMask(int k) {
  uint8 stage = TableByte(kGbaBossTableMaskStage, sprite_health[k] >> 2, sprite_C[k]);
  sprite_C[k] = stage;
  if (stage == 0 && sprite_E[k] != 0) {
    RegrowMask(k);
  } else if (stage == kMaskOff) {
    if (sprite_E[k] != kMaskOff) {
      sprite_hit_timer[k] = 0;
      HelmasaurKing_ExplodeMask(k);
      RecolorDebris();
    }
  } else if (stage != sprite_E[k]) {
    HelmasaurKing_ChipAwayAtMask(k);
    RecolorDebris();
  }
  sprite_E[k] = sprite_C[k];
}

static void SpawnMiniEnemy(int k) {
  SpriteSpawnInfo info;
  int j = Sprite_SpawnDynamicallyEx(k, kTypeMiniEnemy, &info, kMiniMaxSlot);
  if (j < 0)
    return;
  Sprite_SetSpawnedCoordinates(j, &info);
  Sprite_SetY(j, info.r2_y + kMiniOffsetY);
  sprite_D[j] = 0;
  sprite_oam_flags[j] = kMiniPalette;
  sprite_flags5[j] &= 0xf0;
  sprite_bump_damage[j] = kMiniTouchDamage;
  SpritePrep_MiniHelmasaur(j);
}

/** While the mouth is open: two small enemies with the mask off, the fireball with it on. */
static void MouthAttack(int k) {
  uint8 t = sprite_delay_aux2[k];
  if (sprite_E[k] == kMaskOff) {
    if (t == kSpawnTimeFirst || t == kSpawnTimeSecond)
      SpawnMiniEnemy(k);
  } else if (t == kSpawnTimeFirst) {
    HelmasaurKing_SpitFireball(k);
  }
}

static void StartStep(int k) {
  static const int8 kXvel[8] = {-12, -12, -4, 0, 4, 12, 12, 0};
  static const int8 kYvel[8] = {0, 4, 12, 12, 12, 4, 0, 12};
  if (!(sprite_hit_timer[k] || !sprite_delay_main[k]) || HelmasaurKing_MaybeFireball(k))
    return;
  int j = GetRandomNumber() & 7;
  sprite_x_vel[k] = kXvel[j];
  sprite_y_vel[k] = kYvel[j];
  sprite_delay_main[k] = 64;
  if (sprite_C[k] >= kMaskOff || sprite_health[k] < kLowHealth) {
    sprite_x_vel[k] <<= 1;
    sprite_y_vel[k] <<= 1;
    sprite_delay_main[k] >>= 1;
    sprite_B[k] = kFastStep;
  }
  sprite_ai_state[k]++;
}

/** The way back lasts as long as the way out, also when the mask is back on (0x080FC104). By the
    mask alone a fast step with it on would come back twice as far, and out of the arena in time. */
static void StartStepBack(int k) {
  if (!(sprite_hit_timer[k] || !sprite_delay_main[k]) || HelmasaurKing_MaybeFireball(k))
    return;
  sprite_delay_main[k] = 64;
  if (sprite_B[k] == kFastStep)
    sprite_delay_main[k] >>= 1;
  sprite_x_vel[k] = -sprite_x_vel[k];
  sprite_y_vel[k] = -sprite_y_vel[k];
  sprite_ai_state[k]++;
}

static void Walk(int k) {
  switch (sprite_ai_state[k]) {
    case 0:
      StartStep(k);
      break;
    case 1:
      HelmasaurKing_HandleMovement(k);
      if (!sprite_delay_main[k]) {
        sprite_delay_main[k] = 32;
        sprite_ai_state[k]++;
      }
      break;
    case 2:
      StartStepBack(k);
      break;
    case 3:
      HelmasaurKing_HandleMovement(k);
      if (!sprite_delay_main[k]) {
        sprite_ai_state[k] = 0;
        sprite_delay_main[k] = 64;
      }
      break;
  }
}

static void SetVulnerability(int k) {
  if (sprite_C[k] < kMaskOff) {
    sprite_flags4[k] = 0x18;
    sprite_obj_prio[k] &= ~0xe;
    sprite_flags[k] = 0xa;
    return;
  }
  sprite_flags4[k] = 0x1f;
  sprite_flags[k] = 2;
  if (sprite_health[k] < kLastStandHealth)
    sprite_defl_bits[k] |= 4;
}

void GbaBoss_HelmasaurKingPrep(int k) {
  sprite_health[k] <<= 2;
  sprite_bump_damage[k] = (sprite_bump_damage[k] & 0xf0) | kTouchDamageClass;
  sprite_oam_flags[k] = (sprite_oam_flags[k] & 0xf1) | kBodyPalette;
}

void GbaBoss_HelmasaurKing(int k) {
  if (sign8(sprite_C[k]) || sprite_state[k] == 6) {
    Sprite_92_HelmasaurKing(k);
    return;
  }
  SetVulnerability(k);
  HelmasaurKing_Draw(k);
  if (Sprite_ReturnIfInactive(k))
    return;
  PinBlasts(k);
  UpdateMask(k);
  Sprite_CheckDamageFromLink(k);
  HelmasaurKing_SwingTail(k);
  HelmasaurKing_AttemptDamage(k);
  HelmasaurKing_CheckMaskDamageFromHammer(k);
  if (sprite_delay_aux1[k] != 0) {
    if (sprite_delay_aux1[k] == kTailSwingTime && !sprite_anim_clock[k]) {
      sprite_anim_clock[k]++;
      sprite_delay_aux3[k] = 32;
    }
    return;
  }
  if (sprite_delay_aux2[k] != 0) {
    MouthAttack(k);
    return;
  }
  Walk(k);
}
