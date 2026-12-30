/* @layer core-game-hooks @kind native */
#include "gba_dark_link_internal.h"
#include "session_marks.h"

#include <string.h>

#include "src/sprite_main.h"

/**
 * How the last boss hurts the player: an attack box beside the sprite, and the shot of the
 * last of the four.
 *
 * The engine already owns both tests the cartridge runs, the plain one and the one a sword
 * swing can stop. The cartridge gave them a box as wide as the attack for this sprite type
 * (its byte at 0x02010991), where the engine's own are 3 pixels wide. That width is asked for
 * here for the length of one test, through the one call the engine's box routine makes.
 */
enum {
  kRecordDamageClasses = 9,
  kNoBox = 0x80,
  kSwordBoxSize = 8,
  kSwordFrames = 9,
};

static SESSION_MARK uint8 s_box_size;

uint8 GbaAlttp_AttackBoxSize(uint8 engine_size) {
  return s_box_size != 0 ? s_box_size : engine_size;
}

// The engine reads how much a hit hurts from the row of the type that hosts the boss. The row
// holds the cartridge's sixteen classes only between these two calls.
void GbaDarkLink_PutOwnDamage(int k, uint8 *engine_row) {
  const uint8 *record = GbaAlttp_HostedSpriteRecord(kDarkLinkType);
  uint8 *row = &enemy_damage_data[sprite_type[k] * kDlDamageClasses];
  memcpy(engine_row, row, kDlDamageClasses);
  memcpy(row, record + kRecordDamageClasses, kDlDamageClasses);
}

void GbaDarkLink_PutEngineDamage(int k, const uint8 *engine_row) {
  memcpy(&enemy_damage_data[sprite_type[k] * kDlDamageClasses], engine_row, kDlDamageClasses);
}

static void RunBoxTest(int k, uint16 offsets, uint8 size, bool can_be_parried) {
  uint8 engine_row[kDlDamageClasses];
  uint16 engine_offsets = dungmap_var8;
  dungmap_var8 = offsets;
  s_box_size = size;
  GbaDarkLink_PutOwnDamage(k, engine_row);
  if (can_be_parried)
    Guard_ParrySwordAttacks(k);
  else
    Sprite_AttemptDamageToLinkWithCollisionCheck(k);
  GbaDarkLink_PutEngineDamage(k, engine_row);
  s_box_size = 0;
  dungmap_var8 = engine_offsets;
}

void GbaDarkLink_StrikePlayer(int k, int dx, int dy, uint8 size) {
  RunBoxTest(k, (uint8)dy | (uint8)dx << 8, size, false);
}

// The sword's box for the frame on show: the cartridge's two tables at 0x0817D738 and
// 0x0817D780, nine frames for each facing. An X of 0x80 means the frame has no box.
void GbaDarkLink_SwordStrike(int k, bool can_be_parried) {
  int entry = (dl_facing(k) * kSwordFrames + dl_frame(k) % kSwordFrames) * 2;
  uint8 dx = GbaDarkLink_Byte(kDlTab_HitX + entry);
  uint8 dy = GbaDarkLink_Byte(kDlTab_HitY + entry);
  RunBoxTest(k, dy | dx << 8, kSwordBoxSize, can_be_parried);
}

// The shot of the last one's slash (0x08111D48): the engine's own fire shot, sent the way the
// boss faces and set beside the sword. The engine counts facings as right, left, down, up.
void GbaDarkLink_Shoot(int k) {
  uint8 facing = dl_facing(k);
  const uint8 *place = GbaDarkLink_Tables() + kDlTab_ShotOffsets + facing * 2;
  sprite_D[k] = facing ^ 3;
  int shot = Sprite_SpawnFirePhlegm(k);
  sprite_D[k] = facing;
  if (shot < 0)
    return;
  Sprite_SetX(shot, Sprite_GetX(k) + (int8)place[0]);
  Sprite_SetY(shot, Sprite_GetY(k) + (int8)place[1]);
}
