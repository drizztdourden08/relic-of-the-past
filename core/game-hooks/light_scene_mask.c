/* @layer core-game-hooks @kind native */
// The mask of the light picture, written line by line while the frame is drawn (light_scene_mask.h).
#include "game_hooks_internal.h"
#include "light_hidden.h"
#include "light_scene.h"
#include "light_scene_entries.h"
#include "light_scene_mask.h"
#include "light_scene_plain.h"
#include "light_unpaint.h"
#include <stdlib.h>

uint8 *g_light_owner_line;

static uint8 s_owner_line[kPpuXPixels];
static LightMask s_mask;
static bool s_recording;

const LightMask *LightMask_Last(void) { return &s_mask; }

void LightMask_Free(void) {
  free(s_mask.data);
  s_mask.data = NULL;
  s_mask.width = s_mask.height = 0;
  LightPlain_Free();
}

static bool Fit(int width, int height) {
  if (s_mask.data != NULL && s_mask.width == width && s_mask.height == height) return true;
  LightMask_Free();
  s_mask.data = (uint8 *)calloc((size_t)width * height, 2);
  if (s_mask.data == NULL) return false;
  s_mask.width = width;
  s_mask.height = height;
  return true;
}

void GameHook_LightSceneBegin(Ppu *ppu, int rows) {
  const bool asked = (g_light_scene_flags & kLightScene_Record) != 0
                  && !(ppu->renderFlags & (kPpuRenderFlags_NoSprites | kPpuRenderFlags_NoBG3));
  if (!asked) return;
  LightScene_KeepPlace(ppu);
  s_recording = (ppu->renderFlags & kPpuRenderFlags_NewRenderer) && ppu->mode != 7 && !ppu->forcedBlank
             && Fit(256 + ppu->extraLeftRight * 2, rows);
  s_mask.fresh = s_recording;
  if (!s_recording) return;
  memset(s_mask.data, 0, (size_t)s_mask.width * s_mask.height * 2);
  s_mask.serial++;
  g_light_owner_line = s_owner_line;
  LightPlain_Begin(s_mask.width, s_mask.height);
  LightCast_Begin(ppu);
  if (g_light_scene_flags & kLightScene_HideOvals) LightUnpaint_Begin(ppu, !(g_light_scene_flags & kLightScene_KeepPainted));
  if (g_light_scene_flags & kLightScene_OwnFire) LightUnpaint_Fire(ppu);
}

void GameHook_LightSceneEnd(Ppu *ppu) {
  if (!s_recording) return;
  s_recording = false;
  g_light_owner_line = NULL;
  LightPlain_End(ppu);
  Fluid_MergeLight(s_mask.data, LightEntries_Data(), s_mask.width, s_mask.height);
  LightUnpaint_End(ppu);
  LightCast_End(ppu);
}

void GameHook_LightSceneSprites(void) {
  if (s_recording) memset(s_owner_line, 0, sizeof(s_owner_line));
}

// The priority nibble tells the two halves of the ground layer apart, the layer nibble the rest. The
// private color banks raise bit 11 and may touch the layer bits, and only sprites and the HUD use them.
static uint8 LayerOf(PpuZbufType z) {
  const int prio = z >> 12;
  switch (prio) {
    case 0: return (z & 0xff) != 0 ? kLightLayer_Gap : kLightLayer_Backdrop;
    case 7: return kLightLayer_Ground;
    case 11: return kLightLayer_GroundOver;
    case 8:
    case 12: return kLightLayer_Overlay;
    case 1:
    case 3:
    case 15: return kLightLayer_Hud;
    default: return kLightLayer_Sprite;
  }
}

// Whose pixel it is. The hidden player stands behind every sprite that is drawn there.
static uint8 OwnerOf(int x, uint8 owner, const uint8 *hidden) {
  const uint8 cast = LightCast_OfSlot(owner - 1);
  return cast == kLightCast_None && hidden != NULL && hidden[x] ? LightCast_Hidden() : cast;
}

// Sprites of priority p lie in the layer 4p + 2, between the ground's own.
static bool IsCovered(uint8 layer, PpuZbufType z, uint8 hidden) {
  if (hidden) return (z >> 12) > (hidden - 1) * 4 + 2;
  return layer == kLightLayer_Ground || layer == kLightLayer_GroundOver;
}

void GameHook_LightSceneLine(const Ppu *ppu, int y) {
  if (!s_recording) return;
  const int row = y - 1 + ppu->extraTopBottom;
  if (row < 0 || row >= s_mask.height) return;
  const int first = kPpuExtraLeftRight - ppu->extraLeftRight;
  const PpuZbufType *z = ppu->bgBuffers[0].data + first;
  LightEntries_Line(ppu, &s_mask, row);
  const uint8 *hidden = LightCast_Hidden() != kLightCast_None ? LightHidden_Row(ppu, row) : NULL;
  uint8 *out = s_mask.data + (size_t)row * s_mask.width * 2;
  for (int x = 0; x < s_mask.width; x++, out += 2) {
    const uint8 cast = OwnerOf(x, s_owner_line[first + x], hidden);
    out[0] = LayerOf(z[x]);
    out[1] = cast;
    if (cast != kLightCast_None && cast != kLightCast_Air)
      LightCast_Grow(cast, x, row, IsCovered(out[0], z[x], cast == LightCast_Hidden() && hidden != NULL ? hidden[x] : 0));
  }
}
