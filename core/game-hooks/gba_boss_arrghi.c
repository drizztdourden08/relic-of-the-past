/* @layer core-game-hooks @kind native */
#include "gba_boss.h"
#include "gba_boss_arrghus_internal.h"

#include "src/variables.h"
#include "src/misc.h"
#include "src/sprite.h"
#include "src/sprite_main.h"

/**
 * The ring of small ones around the water boss of arena 0xCD, as the cartridge runs them
 * (routine 0x0810CAD0).
 *
 * A small one has four times the health. Pulled out of the ring it may start to flash, and
 * while it flashes a sword hit shocks the player.
 */

enum {
  kSmallLoose = 1,
  kSmallFlashing = 2,
  kSmallFlashTime = 0x80,
  kSmallPieces = 4,
  kSmallZapPicture = 2,
  kTypeBari = 0x23,
};

static void SmallPrepTimer(int k) {
  sprite_delay_aux1[k] = (GetRandomNumber() & 0x3f) + 0x80;
}

void GbaBoss_ArrghiPrep(int k) {
  sprite_bump_damage[k] = (sprite_bump_damage[k] & 0xf0) | kArrghusTouchDamageClass;
  sprite_health[k] <<= 2;
  sprite_flags2[k] = kSmallPieces;
  SmallPrepTimer(k);
}

bool GbaBoss_ArrghiZaps(int k) {
  return sprite_delay_aux2[k] != 0;
}

/** In this room the small ones wear the jellyfish enemy's pictures (routine 0x080E1544), its
    zap included, and keep their own colours. */
static void SmallDraw(int k) {
  if (sprite_graphics[k] != kSmallZapPicture) {
    RedBari_Draw(k);
    return;
  }
  uint8 type = sprite_type[k];
  sprite_type[k] = kTypeBari;
  SpriteDraw_SingleLarge(k);
  sprite_type[k] = type;
}

/** Its two swimming pictures in turn, and the zap every other time while it flashes. */
static uint8 SmallPicture(int k) {
  static const uint8 kGfx[8] = {0, 1, 0, 0, 0, 0, 0, 1};
  uint8 swim = kGfx[++sprite_subtype2[k] >> 3 & 7];
  return sprite_delay_aux2[k] ? frame_counter >> 1 & 2 : swim;
}

static bool SmallOnHook(int k) {
  if (!sprite_B[k])
    return false;
  int j = sprite_B[k] - 1;
  if (ancilla_type[j]) {
    sprite_x_lo[k] = ancilla_x_lo[j];
    sprite_x_hi[k] = ancilla_x_hi[j];
    sprite_y_lo[k] = ancilla_y_lo[j];
    sprite_y_hi[k] = ancilla_y_hi[j];
    sprite_oam_flags[k] = 5;
    sprite_flags3[k] &= ~0x40;
    return true;
  }
  sprite_ai_state[k] = kSmallLoose;
  sprite_B[k] = 0;
  sprite_delay_main[k] = 32;
  return false;
}

static void SmallGoHome(int k) {
  if ((k ^ frame_counter) & 3)
    return;
  uint16 x = overlord_y_lo[k + 7] << 8 | overlord_x_lo[k + 7];
  uint16 y = overlord_gen3[k + 7] << 8 | overlord_gen1[k + 7];
  ProjectSpeedRet pt = Sprite_ProjectSpeedTowardsLocation(k, x, y, 4);
  sprite_y_vel[k] = pt.y;
  sprite_x_vel[k] = pt.x;
  if ((uint8)(sprite_x_lo[k] - overlord_x_lo[k + 7] + 8) < 16 && (uint8)(sprite_y_lo[k] - overlord_gen1[k + 7] + 8) < 16) {
    sprite_ai_state[k] = 0;
    sprite_oam_flags[k] = 0xd;
    sprite_flags3[k] |= 0x40;
  }
}

/** A loose one whose timer ran out flashes or waits again, at even odds. */
static void SmallFlashStep(int k) {
  if (!sprite_ai_state[k])
    return;
  if (sprite_ai_state[k] == kSmallLoose && !sprite_delay_aux1[k]) {
    if (GetRandomNumber() & 1) {
      SmallPrepTimer(k);
    } else {
      sprite_delay_aux2[k] = kSmallFlashTime;
      sprite_ai_state[k] = kSmallFlashing;
    }
  } else if (!sprite_delay_aux2[k]) {
    SmallPrepTimer(k);
    sprite_ai_state[k] = kSmallLoose;
  }
}

void GbaBoss_Arrghi(int k) {
  sprite_obj_prio[k] |= 0x30;
  SmallDraw(k);
  if (Sprite_ReturnIfInactive(k))
    return;
  sprite_graphics[k] = SmallPicture(k);
  if (SmallOnHook(k))
    return;
  if (!sprite_delay_main[k])
    Sprite_CheckDamageToLink(k);
  if (!sprite_ai_state[k]) {
    sprite_x_lo[k] = overlord_x_lo[k + 7];
    sprite_x_hi[k] = overlord_y_lo[k + 7];
    sprite_y_lo[k] = overlord_gen1[k + 7];
    sprite_y_hi[k] = overlord_gen3[k + 7];
    return;
  }
  Sprite_CheckDamageFromLink(k);
  SmallGoHome(k);
  Sprite_MoveXY(k);
  SmallFlashStep(k);
}
