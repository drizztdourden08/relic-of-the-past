/* @layer core-game-hooks @kind native */
#include "gba_ending_internal.h"

#include "src/tagalong.h"

/**
 * The casts of the nine boss rooms of the cartridge's ending. Each routine carries the address of
 * the cartridge routine it follows.
 */

enum { kActive = 9 };

static void Scene_OneBoss(int scene, uint8 type) {
  GbaEndingCast_Type(0, type);
  GbaEndingCast_Place(scene);
  GbaEndingCast_Prep(0);
}

static void Scene_080BC6A0(int scene) {
  GbaEndingCast_Type(0, 0x8c);
  GbaEndingCast_Range(1, 13, 0x8d, 0);
  GbaEndingCast_Place(scene);
  GbaEndingCast_Prep(0);
  GbaEndingCast_PrepRange(1, 13);
  GbaEndingCast_WakeAll();
  overlord_x_lo[3] = 3;  // Its puffs spread on the first turn instead of the fourth.
}

static void Scene_080BCA5C(int scene) {
  GbaEndingCast_Place(scene);
  Blind_SpawnFromMaiden(0x1978, 0x1568);
  sprite_delay_aux2[0] = 0x50;
}

static void Scene_080BDA48(int scene) {
  GbaEndingCast_Type(0, 0xa3);
  GbaEndingCast_Type(1, 0xa4);
  GbaEndingCast_Type(2, 0xa2);
  GbaEndingCast_Place(scene);
  GbaEndingCast_Prep(0);
  GbaEndingCast_Prep(2);
}

static void Scene_080BCF04(int scene) {
  GbaEndingCast_Type(2, 0xcd);
  GbaEndingCast_Type(1, 0xcc);
  GbaEndingCast_Type(0, 0xcb);
  GbaEndingCast_Place(scene);
  GbaEndingCast_WakeAll();
  GbaEndingCast_Prep(0);
  GbaEndingCast_Prep(1);
  GbaEndingCast_Prep(2);
  sprite_delay_main[1] = sprite_delay_main[2] = 2;
}

// He is only drawn while a torch burns, so the cartridge counts one as lit.
static void Scene_Ganon(int scene) {
  Scene_OneBoss(scene, 0xd6);
  byte_7E04C5 = 1;
  sprite_delay_main[0] = 0xff;
  sprite_ai_state[0] = 7;
}

void GbaEnding_CastRoom(int scene) {
  switch (scene) {
    case 9: Scene_OneBoss(scene, 0x92), sprite_delay_aux2[0] = 0x7f; break;                        // 0x080BD9CC
    case 10: Scene_080BC6A0(scene); break;
    case 11: Scene_OneBoss(scene, 0x88); break;                                                     // 0x080BDA10
    case 12: Scene_080BCA5C(scene); break;
    case 13: Scene_080BDA48(scene); break;
    case 14: Scene_OneBoss(scene, 0xbd), sprite_state[0] = kActive, sprite_A[0] = 0x30; break;      // 0x080BDAA8
    case 15: Scene_080BCF04(scene); break;
    case 16: Scene_OneBoss(scene, 0x7a), sprite_ai_state[0] = 6, sprite_delay_main[0] = 0x20; break;  // 0x080BDAF8
    case 17: Scene_Ganon(scene); break;                                                             // 0x080BD27C
  }
}
