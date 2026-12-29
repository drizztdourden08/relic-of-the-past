/* @layer core-game-hooks @kind native */
/**
 * What the second cartridge's own people share: their property bytes and their drawn parts.
 *
 * The cartridge gives each of them an entity type the base game has no routine for, with
 * eight property bytes in its entity tables and a list of parts to draw. Both are read from
 * the cartridge at import and applied here the way the base game applies its own.
 */
#include "gba_alttp_internal.h"

#include "src/sprite.h"
#include "src/sprite_main.h"
#include "src/variables.h"

enum {
  kPartSize = 5,
  kMaxParts = 4,
};

void GbaAlttpApplyProperties(int k, const uint8 *property) {
  sprite_flags2[k] = property[0];
  sprite_health[k] = property[1];
  sprite_bump_damage[k] = property[2];
  sprite_flags3[k] = property[3];
  sprite_oam_flags[k] = property[3] & 0xf;
  sprite_flags4[k] = property[4];
  sprite_flags[k] = property[5];
  sprite_flags5[k] = property[6];
  sprite_defl_bits[k] = property[7];
}

void GbaAlttpPersonPrep(int k, const uint8 *property, uint8 x_nudge) {
  GbaAlttpApplyProperties(k, property);
  sprite_ignore_projectile[k]++;
  Sprite_SetX(k, Sprite_GetX(k) + x_nudge);
}

void GbaAlttpPersonDraw(int k, const uint8 *part_bytes, int count) {
  DrawMultipleData parts[kMaxParts];
  if (count > kMaxParts)
    count = kMaxParts;
  if (count <= 0)
    return;
  for (int i = 0; i < count; i++) {
    const uint8 *part = part_bytes + i * kPartSize;
    parts[i].x = (int8)part[0];
    parts[i].y = (int8)part[1];
    parts[i].char_flags = (uint16)(part[2] | part[3] << 8);
    parts[i].ext = part[4];
  }
  PrepOamCoordsRet info;
  Sprite_DrawMultiplePlayerDeferred(k, parts, count, &info);
  SpriteDraw_Shadow(k, &info);
}
