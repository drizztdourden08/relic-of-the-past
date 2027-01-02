/* @layer core-game-hooks @kind native */
// The place that was left lies over the new one and gives way around the player: through a door the inside opens
// around him where the door is, and what is outside sinks into black. The host fills the cover with the old place's
// picture, shifted so that both sides of the door lie on each other.
#include "../game_hooks_internal.h"
#include "../light_scene.h"
#include <math.h>
#include <stdlib.h>
#include "fluid_sight.h"

enum { kSoftEdge = 46,
       kFirstRing = 12,
       kWholePicture = 420,
       kDarkShare = 62,
       kFull = 256,
       kLinkSlots = 12,
       kWaveWidth = 14,
       kSamePixel = 128,
       kHudMark = 0xffff,
       kMost = 255,
       kHost_WithLight = 2 };
#define kPi 3.14159265f

static uint32 *s_cover, *s_shares;
static bool s_by_host, s_is_lit;
static int s_width, s_height;
static FluidCover s_now;
static uint32 s_began;
static bool s_open = true;
static int s_dark;
static uint8 s_owner[kPpuXPixels];

// The buffer for the picture of the old place, |width| x |height| pixels (BGRA).
static bool MakeRoom(int width, int height) {
  if (width != s_width || height != s_height || s_cover == NULL) {
    free(s_cover), free(s_shares);
    s_cover = calloc((size_t)width * height, sizeof(uint32));
    s_shares = calloc((size_t)width * height, sizeof(uint32));
    const bool both = s_cover != NULL && s_shares != NULL;
    s_width = both ? width : 0, s_height = both ? height : 0;
  }
  return s_width != 0;
}

EMSCRIPTEN_KEEPALIVE
int WasmFluidCover(int width, int height) { return MakeRoom(width, height) ? (int)(uintptr_t)s_cover : 0; }

// With light or drawn ground on, the host lays the finished old picture and the black of the unseen over the finished
// new one, and the line stays the new place's own. For every pixel it gets the share of the old place, how much of
// the black over the new one is gone, and which pixel of the old one to show: across and down, 128 for the same one.
EMSCRIPTEN_KEEPALIVE
int WasmFluidCoverShares(int by_host, int width, int height) {
  s_by_host = by_host != 0 && MakeRoom(width, height);
  s_is_lit = s_by_host && by_host == kHost_WithLight;
  return s_by_host ? (int)(uintptr_t)s_shares : 0;
}

// How bright the old place still is, 0 to 256.
EMSCRIPTEN_KEEPALIVE
int WasmFluidCoverBright(void) { return s_dark; }

// A dark room is drawn by the host's light, black where no lamp reaches. So it can lie open like any other.
bool Fluid_LightDrawsDark(void) { return s_is_lit; }

bool Fluid_HostCovers(void) { return s_by_host && !Fluid_IsSleeping() && s_width == 256 + 2 * g_zenv.ppu->extraLeftRight; }

// The priority nibbles of the HUD's layer (light_scene_mask.c).
static bool IsHud(uint16 shown) {
  int priority = shown >> 12;
  return priority == 1 || priority == 3 || priority == 15;
}

static uint32 ShareWord(int share, int across, int down) {
  return (uint32)(share | kMost << 8 | (kSamePixel + clampi(across, -kSamePixel, 127)) << 16) | (uint32)(kSamePixel + clampi(down, -kSamePixel, 127)) << 24;
}

static bool IsPlayer(uint8 owner) {
  int slot = owner - 1, first = sort_sprites_offset_into_oam_buffer >> 2;
  return owner != 0 && slot < 128 && (g_oam_player[slot] || (slot >= first && slot < first + kLinkSlots));
}

// A figure notes its pixels before the ground in front of it is drawn. The layer says what shows in the end: 0, 7, 8,
// 11 and 12 are ground (LayerOf in light_scene_mask.c).
static bool IsPlayerSeen(uint16 shown, const uint8 *owner) {
  const int layer = shown >> 12;
  return owner != NULL && !(s_now.is_elsewhere && !s_open) && layer != 0 && layer != 7 && layer != 8 && layer != 11 && layer != 12 && IsPlayer(*owner);
}

// Where the new picture stays on top. The HUD is marked, so the host does not show a second one from the old picture,
// and so is the player, whom it keeps lit until the new place has its light.
static uint32 AboveWord(uint16 shown, bool is_player) {
  return (ShareWord(0, 0, 0) | (IsHud(shown) ? (uint32)kHudMark << 16 : 0)) - (is_player ? 1u << 8 : 0);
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
  if (!s_open && Fluid_ShownFrames() - s_began >= (uint32)(s_now.delay + s_now.frames)) s_open = true;
  return !s_open;
}

bool Fluid_OldIsSeen(void) {
  return Fluid_IsCovered() && ((int)(Fluid_ShownFrames() - s_began) - s_now.delay) * 100 < s_now.frames * kDarkShare;
}

static float Smooth(float t) {
  t = t < 0 ? 0 : t > 1 ? 1
                        : t;
  return t * t * (3 - 2 * t);
}

// While the cover lies there, every line notes which figure painted a pixel, so the player stays above it.
void GameHook_FluidCoverBegin(void) {
  if ((Fluid_IsCovered() || Fluid_VeilIsOn()) && g_light_owner_line == NULL) g_light_owner_line = s_owner;
}

void GameHook_FluidCoverSprites(void) {
  if (g_light_owner_line == s_owner) memset(s_owner, 0, sizeof(s_owner));
}

bool Fluid_StandsAbove(uint16 shown, const uint8 *owner) { return IsHud(shown) || IsPlayerSeen(shown, owner); }

static uint32 Mix(uint32 own, uint32 old, int share, int dark) {
  uint32 out = 0;
  for (int shift = 0; shift < 24; shift += 8) {
    int a = own >> shift & 0xff, b = (int)(old >> shift & 0xff) * dark / kFull;
    out |= (uint32)((a * share + b * (kFull - share)) / kFull) << shift;
  }
  return out;
}

// Both places waver from side to side, most in the middle of the |whole| change, and the old one goes over into the
// new in the part |t| of it that follows the beat.
static void WaveLine(uint32 *line, const uint16 *shown, const uint8 *owner, int row, float t, float whole) {
  static uint32 own[kPpuXPixels];
  const uint32 *old = s_cover + (size_t)row * s_width;
  uint32 *shares = s_shares + (size_t)row * s_width;
  const float swing = kWaveWidth * sinf(whole * kPi);
  const int shift = (int)(swing * sinf(row * 0.11f + whole * 21));
  const int share = (int)(kFull * Smooth(t * 1.6f - 0.3f));
  memcpy(own, line, (size_t)s_width * sizeof(uint32));
  for (int i = 0; i < s_width; i++) {
    if (Fluid_StandsAbove(shown[i], owner != NULL ? &owner[i] : NULL)) continue;
    const int from = clampi(i + shift, 0, s_width - 1);
    const bool above = Fluid_StandsAbove(shown[from], owner != NULL ? &owner[from] : NULL);
    shares[i] = ShareWord((kFull - share) * kMost / kFull, from - i, 0);
    if (s_by_host) line[i] = above ? line[i] : own[from];
    else line[i] = Mix(above ? old[from] : own[from], old[from], share, kFull);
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
  float radius = kFirstRing * Smooth(t * 5) - kSoftEdge / 2 * (1 - Smooth(t * 5)) + kWholePicture * grown * sqrtf(sqrtf(grown));
  int dark = (int)(kFull * (1 - Smooth(t * 100 / kDarkShare)));
  s_dark = dark;
  float scale = 1 + s_now.zoom / 100.0f * Smooth(t);
  int middle_x = s_now.x - view_x + ppu->extraLeftRight, middle_y = s_now.y - view_y + ppu->extraTopBottom;
  int old_row = middle_y + (int)((row - middle_y) / scale);
  float dy = (float)(row - middle_y) * 1.15f;
  old_row = clampi(old_row, 0, s_height - 1);
  const uint32 *old = s_cover + (size_t)old_row * s_width;
  uint32 *shares = s_shares + (size_t)row * s_width;
  if (s_now.look == kFluidCover_Waves) {
    WaveLine(line, shown, owner, row, t, (float)(passed + s_now.delay) / (s_now.delay + s_now.frames));
    return;
  }
  for (int i = 0; i < s_width; i++) {
    if (Fluid_StandsAbove(shown[i], owner != NULL ? &owner[i] : NULL)) continue;
    float dx = (float)(i - middle_x);
    int from = middle_x + (int)(dx / scale);
    int share = (int)(kFull * Smooth((radius - sqrtf(dx * dx + dy * dy)) / kSoftEdge + 0.5f));
    if (share >= kFull) continue;
    from = clampi(from, 0, s_width - 1);
    shares[i] = (shares[i] & kMost << 8) | (ShareWord((kFull - share) * kMost / kFull, from - i, old_row - row) & ~(uint32)(kMost << 8));
    if (!s_by_host) line[i] = Mix(line[i], old[from], share, dark);
  }
}

// Rows past the end of a small area are not drawn. The old place lies over them too.
static void CoverEmptyRows(void) {
  static uint32 line[kPpuXPixels];
  static uint16 shown[kPpuXPixels];
  const Ppu *ppu = g_zenv.ppu;
  const int first = ppu->extraTopBottom - ppu->extraTopCur, end = ppu->extraTopBottom + 224 + ppu->extraBottomCur;
  for (int row = 0; row < s_height; row++) {
    if (row >= first && row < end) continue;
    for (int i = 0; i < s_width; i++) s_shares[(size_t)row * s_width + i] = AboveWord(0, false);
    CoverLine(line, shown, NULL, row);
  }
}

void GameHook_FluidCoverEnd(void) {
  if (Fluid_HostCovers() && Fluid_IsCovered()) CoverEmptyRows();
  if (g_light_owner_line == s_owner) g_light_owner_line = NULL;
}

// One finished line of the picture. |row| counts from the top of the frame.
void GameHook_FluidCoverLine(uint32 *line, const uint16 *shown, int row) {
  const int first = kPpuExtraLeftRight - g_zenv.ppu->extraLeftRight;
  const uint8 *owner = g_light_owner_line != NULL ? g_light_owner_line + first : NULL;
  if (row == 0) s_dark = kFull;
  uint32 *shares = Fluid_HostCovers() && row >= 0 && row < s_height ? s_shares + (size_t)row * s_width : NULL;
  for (int i = 0; shares != NULL && i < s_width; i++) shares[i] = AboveWord(shown[first + i], IsPlayerSeen(shown[first + i], owner != NULL ? &owner[i] : NULL));
  if (Fluid_VeilIsOn()) Fluid_VeilLine(line, shown + first, owner, row, shares);
  CoverLine(line, shown + first, owner, row);
}

void Fluid_CoverForget(void) { s_open = true; }
