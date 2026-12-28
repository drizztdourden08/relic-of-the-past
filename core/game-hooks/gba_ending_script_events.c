/* @layer core-game-hooks @kind native */
#include "gba_ending_internal.h"

#include "src/overlord.h"

/**
 * The parts of a scene's routine that only that scene has: a point to look at that moves, a field
 * held still, and the moments the cartridge picks by the scene's frame count.
 */

enum {
  kActive = 9,
  kScene_Birds = 1,
  kScene_Thief = 2,
  kScene_Pair = 3,
  kScene_Guards = 6,
  kScene_Lanmolas = 9,
  kScene_Arrghus = 10,
  kScene_Mothula = 11,
  kScene_Blind = 12,
  kScene_Kholdstare = 13,
  kScene_Vitreous = 14,
  kScene_Trinexx = 15,
};

static uint16 pair_x, pair_y;

static uint16 X(int k) { return sprite_x_lo[k] | sprite_x_hi[k] << 8; }
static uint16 Y(int k) { return sprite_y_lo[k] | sprite_y_hi[k] << 8; }

static void LookAt(int k) {
  link_x_coord = X(k);
  link_y_coord = Y(k);
}

// Half a sine wave, mirrored: the cartridge's way to a circle of radius 56 (0x080BB928).
static int16 Swing(uint16 angle) {
  int16 reach = kSinusLookupTable[(angle & 0x100 ? 0x200 - angle : angle) & 0xff] * 7 >> 5;
  return angle & 0x100 ? -reach : reach;
}

static void Circle(int k) {
  uint16 angle = (k * 0x20 + frame_counter) * 2 & 0x1ff;
  uint16 x = link_x_coord + Swing(angle), y = link_y_coord + Swing(angle + 0x80 & 0x1ff);
  sprite_x_lo[k] = x, sprite_x_hi[k] = x >> 8;
  sprite_y_lo[k] = y, sprite_y_hi[k] = y >> 8;
  sprite_x_vel[k] = sprite_y_vel[k] = 0;
}

void GbaEndingScript_Start(int scene) {
  if (scene == kScene_Pair) {
    pair_x = (X(0) + X(1)) >> 1;
    pair_y = (Y(0) + Y(1) - 0x10) >> 1;
  }
  if (scene == kScene_Mothula)
    Overlord07_MovingFloor(0);
}

void GbaEndingScript_Before(int scene, int k) {
  uint8 type = sprite_type[k];
  if (scene == kScene_Birds && type == 0xa8 && sprite_A[k] == 0)
    Circle(k);
  if (scene == kScene_Thief && type != 0x12)
    LookAt(4);
  if (scene == kScene_Pair && type == 0xc4)
    link_x_coord = pair_x, link_y_coord = pair_y;
  if (scene == kScene_Guards && type == 0xd0)
    LookAt(1);
  if (scene == kScene_Lanmolas)
    sprite_obj_prio[k] |= 0x30;
}

void GbaEndingScript_After(int scene, int k) {
  if (scene == kScene_Arrghus && sprite_type[k] == 0x8c && sprite_ai_state[k] != 5)
    sprite_x_vel[k] = sprite_y_vel[k] = 0;
}

// Kill every awake sprite of two types in a slot range, the way a hit that empties its health does
// (the cartridge's 0x080C2160 with the health set to nothing first).
static void Fell(int first, uint8 type_a, uint8 type_b) {
  for (int k = 15; k >= first; k--) {
    if ((sprite_type[k] != type_a && sprite_type[k] != type_b) || sprite_state[k] != kActive)
      continue;
    sprite_health[k] = 0;
    Sprite_MiniMoldorm_Recoil(k);
  }
}

static void TimedTrinexx(void) {
  if (R16 == 100) {
    for (int k = 15; k >= 0; k--) {
      if ((sprite_type[k] != 0xcc && sprite_type[k] != 0xcd) || sprite_ai_state[k] == 2)
        continue;
      sprite_ai_state[k] = 3;
      sprite_delay_main[k] = 0x7f;
    }
  }
  if (R16 == 300)
    Fell(0, 0xcc, 0xcd);
}

void GbaEndingScript_Timed(int scene) {
  if (scene == kScene_Lanmolas && R16 == 500)
    sprite_health[0] = 1;
  if (scene == kScene_Arrghus && R16 == 400)
    Fell(0, 0x8d, 0x8d);
  if (scene == kScene_Blind && R16 == 500)
    sprite_F[0] = 0xb, sprite_z_subpos[0] = 3;
  if (scene == kScene_Kholdstare && R16 == 300)
    sprite_flags3[0] = 0xc0, sprite_ai_state[0] = 1;
  if (scene == kScene_Vitreous && R16 == 300) {
    Fell(5, 0xbe, 0xbe);
    sprite_A[0] = 0x10;
  }
  if (scene == kScene_Trinexx)
    TimedTrinexx();
}
