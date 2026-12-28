/* @layer core-game-hooks @kind native */
#include "gba_ending_internal.h"

#include "src/sprite_main.h"

/**
 * The casts of the nine outdoor scenes of the cartridge's ending. Each routine carries the
 * address of the cartridge routine it follows.
 */

enum { kNoHit = 0x80,
       kTagDistance = 0x32 };

static void Scene_080BB754(int scene) {
  for (int k = 9; k >= 0; k--) {
    GbaEndingCast_Type(k, 0x22);
    sprite_delay_main[k] = k * 4;
    sprite_subtype2[k] = k;
  }
  GbaEndingCast_Type(10, 0xb6);
  sprite_subtype2[10] = 4;
  GbaEndingCast_Place(scene);
}

static void Scene_080BB87C(int scene) {
  GbaEndingCast_Range(8, 9, 0x12, kNoHit);
  GbaEndingCast_Range(0, 7, 0xa8, 0);
  GbaEndingCast_PrepRange(0, 7);
  for (int k = 7; k >= 0; k--)
    sprite_defl_bits[k] |= kNoHit;
  GbaEndingCast_Place(scene);
}

static void Scene_080BBB74(int scene) {
  GbaEndingCast_Type(4, 0x12);
  sprite_defl_bits[4] |= kNoHit;
  GbaEndingCast_Range(0, 3, 0xaa, kNoHit);
  GbaEndingCast_Place(scene);
  sprite_head_dir[4] = 3;
}

static void Scene_080BBD34(int scene) {
  GbaEndingCast_Range(2, 3, 0x19, kNoHit);
  GbaEndingCast_Range(0, 1, 0xc4, kNoHit);
  sprite_delay_main[0] = sprite_delay_main[1] = 0x60;
  GbaEndingCast_Place(scene);
  GbaEndingCast_PrepRange(2, 3);
}

static void Scene_080BBF44(int scene) {
  GbaEndingCast_Range(5, 7, 0x55, kNoHit);
  GbaEndingCast_Range(0, 4, 0x08, kNoHit);
  GbaEndingCast_Place(scene);
  GbaEndingCast_PrepRange(0, 7);
  GbaEndingCast_WakeAll();
}

static void Scene_080BD920(int scene) {
  GbaEndingCast_Range(0, 4, 0xcf, 0);
  GbaEndingCast_Place(scene);
  for (int k = 4; k >= 0; k--) {
    GbaEndingCast_Prep(k);
    sprite_delay_main[k] = kTagDistance * (k + 1);
  }
}

static void Scene_080BC198(int scene) {
  GbaEndingCast_Type(0, 0x41);
  sprite_defl_bits[0] |= kNoHit;
  GbaEndingCast_Range(1, 5, 0xd0, kNoHit);
  GbaEndingCast_Place(scene);
  SpritePrep_StandardGuard(1);
}

static void Scene_080BD970(int scene) {
  GbaEndingCast_Range(0, 1, 0xb9, 0);
  GbaEndingCast_Place(scene);
  sprite_subtype2[1] = 2;
  sprite_head_dir[1] = 0;
}

static void Scene_080BC420(int scene) {
  const uint8 *facing = GbaEnding_Block(scene, kEw_FacingOffset);
  GbaEndingCast_Range(0, 4, 0x11, kNoHit);
  for (int k = GbaEnding_Word(scene, kEw_FacingCount) - 1; k >= 0; k--) {
    bool waits = k == 4 || k == 2 || k == 1;
    sprite_ai_state[k] = waits;
    sprite_delay_main[k] = waits ? 0x40 : 0;
    sprite_D[k] = facing[k];
  }
  GbaEndingCast_Place(scene);
}

void GbaEnding_CastOutdoors(int scene) {
  switch (scene) {
    case 0: Scene_080BB754(scene); break;
    case 1: Scene_080BB87C(scene); break;
    case 2: Scene_080BBB74(scene); break;
    case 3: Scene_080BBD34(scene); break;
    case 4: Scene_080BBF44(scene); break;
    case 5: Scene_080BD920(scene); break;
    case 6: Scene_080BC198(scene); break;
    case 7: Scene_080BD970(scene); break;
    case 8: Scene_080BC420(scene); break;
  }
}
