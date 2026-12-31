/* @layer core-game-hooks @kind native */
// The place that was left lies over the new one and gives way around the player: through a door the inside opens
// around him where the door is, and what is outside sinks into black. The host fills the cover with the old place's
// picture, shifted so that both sides of the door lie on each other.
#include "../game_hooks_internal.h"
#include "../light_scene.h"
#include <math.h>
#include <stdlib.h>
#include "fluid_sight.h"

enum { kSoftEdge = 46, kFirstRing = 12, kWholePicture = 420, kDarkShare = 62, kFull = 256, kLinkSlots = 12, kWaveWidth = 14 };
#define kPi 3.14159265f

static uint32 *s_cover;
static int s_width, s_height;
static FluidCover s_now;
static uint32 s_began;
static bool s_open = true;
static uint8 s_owner[kPpuXPixels];

// The buffer for the picture of the old place, |width| x |height| pixels (BGRA).
EMSCRIPTEN_KEEPALIVE
int WasmFluidCover(int width, int height) {
  if (width != s_width || height != s_height || s_cover == NULL) {
    free(s_cover);
    s_cover = calloc((size_t)width * height, sizeof(uint32));
    s_width = s_cover ? width : 0, s_height = s_cover ? height : 0;
  }
  return (int)(uintptr_t)s_cover;
}

void Fluid_CoverStart(const FluidCover *cover) {
  s_now = *cover;
  s_began = Fluid_ShownFrames();
  s_open = false;
  if (s_cover != NULL) memset(s_cover, 0, (size_t)s_width * s_height * sizeof(uint32));
}

// A sleeping copy was taken with the cover in it, and never draws it.
bool Fluid_IsCovered(void) {
  if (Fluid_IsSleeping()) return false;
  if (!s_open && Fluid_ShownFrames() - s_began  >= (uint32)(s_now.delay + s_now.frames)) s_open = true;
  return !s_open;
}

static float Smooth(float t) {
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  return t * t * (3 - 2 * t);
}

static bool IsPlayer(uint8 owner) {
  int slot = owner - 1, first = sort_sprites_offset_into_oam_buffer >> 2;
  return owner != 0 && slot < 128 && (g_oam_player[slot] || (slot >= first && slot < first + kLinkSlots));
}

// While the cover lies there, every line notes which figure painted a pixel, so the player stays above it.
void GameHook_FluidCoverBegin(void) {
  if ((Fluid_IsCovered() || Fluid_VeilIsOn()) && g_light_owner_line == NULL) g_light_owner_line = s_owner;
}

void GameHook_FluidCoverSprites(void) {
  if (g_light_owner_line == s_owner) memset(s_owner, 0, sizeof(s_owner));
}

void GameHook_FluidCoverEnd(void) {
  if (g_light_owner_line == s_owner) g_light_owner_line = NULL;
}

// The priority nibbles of the HUD's layer (light_scene_mask.c).
static bool IsHud(uint16 shown) {
  int priority = shown >> 12;
  return priority == 1 || priority == 3 || priority == 15;
}

bool Fluid_StandsAbove(uint16 shown, const uint8 *owner) { return IsHud(shown) || (owner != NULL && IsPlayer(*owner)); }

static uint32 Mix(uint32 own, uint32 old, int share, int dark) {
  uint32 out = 0;
  for (int shift = 0; shift < 24; shift += 8) {
    int a = own >> shift & 0xff, b = (int)(old >> shift & 0xff) * dark / kFull;
    out |= (uint32)((a * share + b * (kFull - share)) / kFull) << shift;
  }
  return out;
}

// Both places waver from side to side, most in the middle of the change, and the old one goes over into the new.
static void WaveLine(uint32 *line, const uint16 *shown, const uint8 *owner, const uint32 *old, int row, float t) {
  static uint32 own[kPpuXPixels];
  const float swing = kWaveWidth * sinf(t * kPi);
  const int shift = (int)(swing * sinf(row * 0.11f + t * 21));
  const int share = (int)(kFull * Smooth(t * 1.6f - 0.3f));
  memcpy(own, line, (size_t)s_width * sizeof(uint32));
  for (int i = 0; i < s_width; i++) {
    if (Fluid_StandsAbove(shown[i], owner != NULL ? &owner[i] : NULL)) continue;
    const int from = clampi(i + shift, 0, s_width - 1);
    const bool above = Fluid_StandsAbove(shown[from], owner != NULL ? &owner[from] : NULL);
    line[i] = Mix(above ? old[from] : own[from], old[from], share, kFull);
  }
}

static void CoverLine(uint32 *line, const uint16 *shown, const uint8 *owner, int row) {
  if (s_open || Fluid_IsSleeping() || s_cover == NULL || row < 0 || row >= s_height) return;
  const Ppu *ppu = g_zenv.ppu;
  if (s_width != 256 + 2 * ppu->extraLeftRight) return;
  int view_x, view_y;
  Fluid_ViewPlace(&view_x, &view_y);
  int passed = (int)(Fluid_ShownFrames() - s_began) - s_now.delay;
  float t = passed < 0 ? 0 : (float)passed / s_now.frames, grown = Smooth(t * 0.95f);
  float radius = kFirstRing * Smooth(t * 5) + kWholePicture * grown * sqrtf(sqrtf(grown));
  int dark = (int)(kFull * (1 - Smooth(t * 100 / kDarkShare)));
  float scale = 1 + s_now.zoom / 100.0f * Smooth(t);
  int middle_x = s_now.x - view_x + ppu->extraLeftRight, middle_y = s_now.y - view_y + ppu->extraTopBottom;
  int old_row = middle_y + (int)((row - middle_y) / scale);
  float dy = (float)(row - middle_y) * 1.15f;
  const uint32 *old = s_cover + (size_t)clampi(old_row, 0, s_height - 1) * s_width;
  if (s_now.look == kFluidCover_Waves) {
    WaveLine(line, shown, owner, s_cover + (size_t)row * s_width, row, t);
    return;
  }
  for (int i = 0; i < s_width; i++) {
    if (Fluid_StandsAbove(shown[i], owner != NULL ? &owner[i] : NULL)) continue;
    float dx = (float)(i - middle_x);
    int from = middle_x + (int)(dx / scale);
    int share = (int)(kFull * Smooth((radius - sqrtf(dx * dx + dy * dy)) / kSoftEdge + 0.5f));
    if (share < kFull) line[i] = Mix(line[i], old[clampi(from, 0, s_width - 1)], share, dark);
  }
}

// One finished line of the picture. |row| counts from the top of the frame.
void GameHook_FluidCoverLine(uint32 *line, const uint16 *shown, int row) {
  const int first = kPpuExtraLeftRight - g_zenv.ppu->extraLeftRight;
  const uint8 *owner = g_light_owner_line != NULL ? g_light_owner_line + first : NULL;
  if (Fluid_VeilIsOn()) Fluid_VeilLine(line, shown + first, owner, row);
  CoverLine(line, shown + first, owner, row);
}
