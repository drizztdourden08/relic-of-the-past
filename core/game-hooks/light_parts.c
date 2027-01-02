/* @layer core-game-hooks @kind native */
// The pieces of the picture and whose they are (light_parts.h).
#include "game_hooks_internal.h"
#include "fluid/fluid_world.h"
#include "light_parts.h"
#include "light_scene.h"

enum {
  kSlots = 128,
  kHiddenRow = 0xf0,
};

enum {
  kHeader_Parts,
  kHeader_Count,
  kHeader_Memory,
  kHeader_Picture,
  kHeader_Pitch,
  kHeader_Left,
  kHeader_Top,
  kHeader_CalmFlashes,
  kHeader_Vram,
  kHeader_Words,
};

static LightPart s_part[kSlots];
static int32 s_header[kHeader_Words];

static int LockShift(const Ppu *ppu, int slot, int shift) {
  return ppu->lockShiftSomeFixed && ppu->oamLockFixed[slot] ? 0 : shift;
}

// The place of an entry as the picture unit reads it (ppu_evaluateSpritesWith), in pixels of the picture.
static int ColumnOf(const Ppu *ppu, int slot, const LightEntry *entry) {
  int x = entry->low_x + (entry->high & 1) * 256;
  if (ppu->extraLeftRight != 0 || ppu->farView) x += (int8_t)entry->wide * 512;
  else if (x >= 256) x -= 512;
  return x + LockShift(ppu, slot, ppu->cameraLockShiftX) + ppu->extraLeftRight;
}

int LightParts_PictureX(const Ppu *ppu, int slot, int low, bool high) {
  return ColumnOf(ppu, slot, &(LightEntry){(uint8)low, 0, high, ppu->oamHighX[slot], 0});
}

int LightParts_PictureY(const Ppu *ppu, int slot, int low) {
  const int marker = ppu->extraTopBottom != 0 || ppu->farView || ppu->cameraLockShiftY ? ppu->oamHighY[slot] : 0;
  int y = low;
  if (ppu->extraTopBottom != 0 || ppu->farView) y += marker != 0 ? (int8_t)(uint8_t)(marker - 0x80) * 256 : 0;
  else if (ppu->cameraLockShiftY && y >= kHiddenRow) y = y == kHiddenRow ? -marker : y - 256;
  return y + LockShift(ppu, slot, ppu->cameraLockShiftY) + ppu->extraTopBottom;
}

bool LightParts_IsHidden(const Ppu *ppu, int slot, int low) {
  const bool has_marker = (ppu->extraTopBottom != 0 || ppu->farView || ppu->cameraLockShiftY) && ppu->oamHighY[slot] != 0;
  return low == kHiddenRow && !has_marker;
}

LightPart LightParts_Of(const Ppu *ppu, int slot, LightEntry entry) {
  const uint16 look = entry.look;
  return (LightPart){
    .x = (int16)ColumnOf(ppu, slot, &entry),
    .y = (int16)LightParts_PictureY(ppu, slot, entry.low_y),
    .tile = look & 0x1ff,
    .cell = (uint16)(((look & 0x100) ? ppu->objTileAdr2 : ppu->objTileAdr1) + (look & 0xff) * 16),
    .size = (entry.high & 2) ? 16 : 8,
    .row = (look >> 9) & 7,
    .flip = (uint8)(((look & 0x4000) ? kLightPart_FlipX : 0) | ((look & 0x8000) ? kLightPart_FlipY : 0)),
  };
}

static LightPart PartOf(const Ppu *ppu, int slot) {
  const uint16 place = ppu->oam[slot * 2];
  const uint8 high = (ppu->oam[0x100 + (slot >> 3)] >> ((slot & 7) * 2)) & 3;
  LightPart part = LightParts_Of(ppu, slot, (LightEntry){place & 0xff, place >> 8, high, ppu->oamHighX[slot], ppu->oam[slot * 2 + 1]});
  part.cast = LightCast_OfSlot(slot);
  return part;
}

void LightParts_Keep(const Ppu *ppu) {
  int count = 0;
  for (int slot = 0; slot < kSlots; slot++)
    if (!LightParts_IsHidden(ppu, slot, ppu->oam[slot * 2] >> 8)) s_part[count++] = PartOf(ppu, slot);
  s_header[kHeader_Parts] = (int32)(uintptr_t)s_part;
  s_header[kHeader_Count] = count;
  s_header[kHeader_Memory] = (int32)(uintptr_t)g_ram;
  s_header[kHeader_Picture] = (int32)(uintptr_t)ppu->renderBuffer;
  s_header[kHeader_Pitch] = (int32)ppu->renderPitch;
  s_header[kHeader_Left] = BG2HOFS_copy2 - ppu->extraLeftRight - ppu->cameraLockShiftX + GameHook_FluidShake(false);
  s_header[kHeader_Top] = BG2VOFS_copy2 - ppu->extraTopBottom - ppu->cameraLockShiftY + GameHook_FluidShake(true);
  s_header[kHeader_CalmFlashes] = (enhanced_features0 & kFeatures0_DimFlashes) != 0;
  s_header[kHeader_Vram] = (int32)(uintptr_t)ppu->vram;
}

// The pieces of the last recorded picture, front first, with the game's memory, the picture itself and
// the place of its corner in the world. 0 while nothing is recorded.
EMSCRIPTEN_KEEPALIVE
int WasmLightParts(void) {
  if (!(g_light_scene_flags & kLightScene_Record) || s_header[kHeader_Parts] == 0) return 0;
  return (int)(uintptr_t)s_header;
}
