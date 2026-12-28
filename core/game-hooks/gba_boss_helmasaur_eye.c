/* @layer core-game-hooks @kind native */
/**
 * The armoured boss's eye.
 *
 * With under 12 health left the cartridge draws one picture more, in front of the bare face
 * (0x080FD23A, piece 0x0817A940). Its four tiles are the only ones of that enemy sheet the
 * engine's own sheet leaves empty, so they are copied in from the cartridge's sheet.
 */
#include "gba_boss.h"

#include <string.h>

#include "gba_alttp_internal.h"

#include "src/variables.h"
#include "src/sprite.h"

enum {
  kEyeHealth = 12,
  kEyeSheet = 62,
  kEyeTile = 0x26,
  kEyeCharacter = 0x0be6,
  kEyeY = 8,
  kLarge = 2,
  kTileRow = 16,
  kTileBytes = 32,
  kTileWords = 16,
  kPairBytes = 2 * kTileBytes,
  kLastSlotVram = 0x5c00,
  kOamEntryBytes = 4,
};

static const uint8 *EyeTiles(void) {
  MemBlk ids = GbaAlttpAsset(kGbaAssetSpriteSheetIds);
  for (size_t i = 0; i < ids.size; i++) {
    if (ids.ptr[i] == kEyeSheet)
      return FindIndexInMemblk(GbaAlttpAsset(kGbaAssetSpriteGfxSnes4bpp), i).ptr + kEyeTile * kTileBytes;
  }
  return NULL;
}

static bool InstallEyeTiles(void) {
  const uint8 *tiles = EyeTiles();
  if (tiles == NULL)
    return false;
  for (int row = 0; row < 2; row++) {
    uint16 *vram = &g_zenv.vram[kLastSlotVram + (kEyeTile + row * kTileRow) * kTileWords];
    const uint8 *source = tiles + row * kTileRow * kTileBytes;
    if (memcmp(vram, source, kPairBytes) != 0)
      memcpy(vram, source, kPairBytes);
  }
  return true;
}

void GbaAlttp_BossHelmasaurEye(int k, struct PrepOamCoordsRet *info) {
  static const DrawMultipleData kEye = { 0, kEyeY, kEyeCharacter, kLarge };
  if (GbaBoss_ArenaRoom() != kGbaBossRoomHelmasaur || sprite_health[k] >= kEyeHealth || !InstallEyeTiles())
    return;
  Sprite_DrawMultiple(k, &kEye, 1, info);
  oam_cur_ptr += kOamEntryBytes;
  oam_ext_cur_ptr++;
}
