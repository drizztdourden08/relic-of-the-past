/* @layer core-game-hooks @kind native */
/**
 * Now and then a light rock sparkles. The first blow of the sword gets Rupees out of it, the second a lit
 * bomb, and then it is a rock like any other. No list of the handheld names such rocks, so it is luck.
 *
 * What is known of the rock lies in recorded WRAM at the end of the options (features.h), so a save state
 * and a replay hold it. The luck is drawn in the first frame of play of a new area.
 */
#include "ground_finds.h"
#include "handheld.h"

#include "src/ancilla.h"
#include "src/features.h"
#include "src/misc.h"
#include "src/sprite.h"
#include "src/sprite_main.h"
#include "src/variables.h"

enum {
  kRam_Sparkle = kRam_HandheldEnd - 10,
  kTile_LightRock = 0x20f,
  kOneIn = 4,
  kGlintEvery = 32,
  kGlint = 0x3c,
  kGlintFrames = 4,
  kNear = 256,
  kSwingHits = 5,
  kSprite_GreenRupee = 0xd9,
  kRupees = 6,
};

typedef enum SparklePhase {
  kSparkle_None,
  kSparkle_Undecided,
  kSparkle_Fresh,
  kSparkle_Struck,
} SparklePhase;

_Static_assert(kRam_Handheld + kHandheld_Count <= kRam_Sparkle, "the options have reached the sparkling rock");

#define sparkle_pos (*(uint16 *)(g_ram + kRam_Sparkle))
#define sparkle_phase (*(uint8 *)(g_ram + kRam_Sparkle + 2))

static uint16 PosAt(int row, int column) {
  return row * 128 + column * 2;
}

static int Rows(void) {
  return ((overworld_offset_mask_y & 0x3f0) >> 4) + 1;
}

static int Columns(void) {
  return ((overworld_offset_mask_x & 0x7e) >> 1) + 1;
}

static uint16 RockNumber(int number, int *count) {
  *count = 0;
  for (int row = 0; row < Rows(); row++) {
    for (int column = 0; column < Columns(); column++) {
      uint16 pos = PosAt(row, column);
      if (overworld_tileattr[pos >> 1] != kTile_LightRock) continue;
      if ((*count)++ == number) return pos;
    }
  }
  return 0;
}

static void Decide(void) {
  int rocks;
  sparkle_phase = kSparkle_None;
  RockNumber(-1, &rocks);
  if (rocks == 0 || GetRandomNumber() % kOneIn != 0) return;
  sparkle_pos = RockNumber(GetRandomNumber() % rocks, &rocks);
  sparkle_phase = kSparkle_Fresh;
}

static Point16U CornerOf(uint16 pos) {
  return (Point16U){overworld_offset_base_x * 8 + (pos & 0x7e) * 8, overworld_offset_base_y + (pos >> 7) * 16};
}

static bool IsNear(Point16U at) {
  return (uint16)(at.x - link_x_coord + kNear) < 2 * kNear && (uint16)(at.y - link_y_coord + kNear) < 2 * kNear;
}

static void Glint(Point16U at) {
  int k = Ancilla_AllocHigh();
  if (k < 0) return;
  uint8 spot = GetRandomNumber();
  ancilla_type[k] = kGlint;
  ancilla_item_to_link[k] = 0;
  ancilla_timer[k] = kGlintFrames;
  ancilla_floor[k] = 0;
  Ancilla_SetXY(k, at.x + (spot & 7), at.y + (spot >> 4 & 7));
}

void GameHook_AreaMayHaveSparkle(void) {
  if (Handheld(kHandheld_SparklingRocks)) sparkle_phase = kSparkle_Undecided;
}

void GameHook_SparklingRock(void) {
  if (!Handheld(kHandheld_SparklingRocks) || submodule_index != 0 || sparkle_phase == kSparkle_None) return;
  if (sparkle_phase == kSparkle_Undecided) Decide();
  if (sparkle_phase == kSparkle_None) return;
  if (overworld_tileattr[sparkle_pos >> 1] != kTile_LightRock) {
    sparkle_phase = kSparkle_None;
    return;
  }
  Point16U at = CornerOf(sparkle_pos);
  if (frame_counter % kGlintEvery == 0 && IsNear(at)) Glint(at);
}

static void DropLitBomb(Point16U at) {
  SpriteSpawnInfo info;
  int k = Sprite_SpawnDynamically(0, 0x4a, &info);
  if (k < 0) return;
  Sprite_TransmuteToBomb(k);
  Sprite_SetX(k, at.x);
  Sprite_SetY(k, at.y + 16);
  sprite_x_vel[k] = sprite_y_vel[k] = 0;
  sprite_z[k] = 0;
  sprite_z_vel[k] = 24;
  sprite_delay_aux1[k] = 160;
  sprite_floor[k] = 0;
  SpriteSfx_QueueSfx3WithPan(k, 0x13);
}

void SparklingRock_Struck(uint16 pos) {
  if (!Handheld(kHandheld_SparklingRocks) || sparkle_phase < kSparkle_Fresh || pos != sparkle_pos) return;
  if (button_b_frames != kSwingHits) return;
  Point16U at = CornerOf(pos);
  if (sparkle_phase == kSparkle_Fresh) {
    Finds_Spray(&(FindSpray){kSprite_GreenRupee, kRupees, at.x, at.y, (link_direction_facing >> 1) ^ 1});
    sparkle_phase = kSparkle_Struck;
    return;
  }
  DropLitBomb(at);
  sparkle_phase = kSparkle_None;
}
