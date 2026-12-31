/* @layer core-game-hooks @kind native */
// The colors of two areas go over into each other at their border (seam_colors.h).
#include "game_hooks_internal.h"
#include "seam_colors.h"
#include "seam_pieces.h"
#include "seam_veil.h"
#include "shown_area.h"
#include "src/load_gfx.h"

enum {
  kReach = 64,
  kPastEnd = 32,
  kMaxSeams = 4,
  kSlots = kSeamColors_Slots,
  kSlotsInRow = 16,
  kRockRow = 2,
  kEdgeRow = 4,
  kChannels = 3,
  kChannelBits = 5,
  kChannelMask = 31,
  kChannelFull = 255,
  kBrightnessFull = 15,
  kWholeWay = kReach * kPastEnd * 2,
  kColorMask = 0x7fff,
};

// |line| is the world x of the border, |from| and |to| the world y it runs along, |rock| and |edge| the places of the
// palette rows 2 and 4 that both areas use for the same thing.
typedef struct SeamColor {
  uint8 left, right;
  uint16 line, from, to, rock, edge;
} SeamColor;

static const SeamColor kSeamColors[] = {
  {0x02, 0x03, 1536, 216, 512, 0x009e, 0},      {0x42, 0x43, 1536, 256, 512, 0x009e, 0},
  {0x0a, 0x03, 1536, 512, 1024, 0x009e, 0x06},  {0x4a, 0x43, 1536, 512, 1024, 0x009e, 0x0e},
  {0x05, 0x0f, 3584, 512, 976, 0x001e, 0},      {0x45, 0x4f, 3584, 512, 976, 0x009e, 0},
};

typedef struct ShownSeam {
  const SeamColor *seam;
  bool is_moved[kSlots];
  int16 apart[kSlots][kChannels];
} ShownSeam;

static uint8 s_ram[sizeof(g_ram)];
static ShownSeam s_shown[kMaxSeams];
static uint16 s_own[kSlots];
static int s_count, s_area = -1;
static bool s_is_near;

// The game can only read the colors of an area into its own memory, so that is kept and put back.
void SeamColors_Read(int area, uint16 *colors) {
  memcpy(s_ram, g_ram, sizeof(s_ram));
  BYTE(overworld_screen_index) = area;
  overworld_palette_aux_or_main = 0;
  OverworldLoadScreensPaletteSet();
  Overworld_LoadPalettes(kOverworldBgPalettes[area], overworld_sprite_palettes[area]);
  memcpy(colors, aux_palette_buffer, kSlots * sizeof(uint16));
  memcpy(g_ram, s_ram, sizeof(s_ram));
}

static bool IsShared(const SeamColor *seam, int slot) {
  const int row = slot / kSlotsInRow, bit = slot % kSlotsInRow;
  return (row == kRockRow && (seam->rock >> bit & 1)) || (row == kEdgeRow && (seam->edge >> bit & 1));
}

static void Measure(ShownSeam *shown, const uint16 *other) {
  for (int slot = 0; slot < kSlots; slot++) {
    shown->is_moved[slot] = IsShared(shown->seam, slot) && s_own[slot] != other[slot];
    for (int i = 0; i < kChannels; i++) {
      const int shift = i * kChannelBits, step = (other[slot] >> shift & kChannelMask) - (s_own[slot] >> shift & kChannelMask);
      shown->apart[slot][i] = (int16)(step * kChannelFull / kChannelMask);
    }
  }
}

static void FindSeams(int area) {
  uint16 other[kSlots];
  s_area = area;
  s_count = 0;
  for (size_t i = 0; i < countof(kSeamColors); i++) {
    const SeamColor *seam = &kSeamColors[i];
    if ((seam->left != area && seam->right != area) || s_count == kMaxSeams) continue;
    if (s_count == 0) SeamColors_Read(area, s_own);
    s_shown[s_count].seam = seam;
    SeamColors_Read(seam->left == area ? seam->right : seam->left, other);
    Measure(&s_shown[s_count++], other);
  }
}

bool SeamColors_IsLand(const Ppu *ppu) {
  return SeamPieces_On() && ShownArea() >= 0 && ppu->mode != 7 && !ppu->forcedBlank && ppu->bgLayer[1].useWorld;
}

void SeamColors_Corner(const Ppu *ppu, int *left, int *top) {
  const BgLayer *ground = &ppu->bgLayer[1];
  *left = ow_scroll_vars0.xstart + ground->hScroll + ground->worldOffX - ppu->cameraLockShiftX - ppu->extraLeftRight;
  *top = ow_scroll_vars0.ystart + ground->vScroll + ground->worldOffY - ppu->cameraLockShiftY;
}

void SeamColors_Begin(const Ppu *ppu) {
  const int area = ShownArea();
  s_is_near = SeamColors_IsLand(ppu);
  if (s_is_near && area != s_area) FindSeams(area);
  s_is_near = s_is_near && s_count > 0;
}

static int Along(const SeamColor *seam, int y) {
  const int outside = IntMax(seam->from - y, y - seam->to + 1);
  return IntMax(0, kPastEnd - IntMax(0, outside));
}

static void Move(uint8 *pixel, const int16 *apart, int red, int part, int brightness) {
  for (int i = 0; i < kChannels; i++) {
    uint8 *channel = &pixel[red == 0 ? i : red - i];
    *channel = (uint8)IntMax(0, IntMin(kChannelFull, *channel + apart[i] * part / kWholeWay * brightness / kBrightnessFull));
  }
}

static void MoveLine(const Ppu *ppu, const ShownSeam *shown, int left, int along, uint8 *pixels, int red) {
  const int width = 256 + 2 * ppu->extraLeftRight, middle = shown->seam->line - left;
  const PpuZbufType *drawn = ppu->bgBuffers[0].data + kPpuExtraLeftRight - ppu->extraLeftRight;
  for (int x = IntMax(0, middle - kReach); x < IntMin(width, middle + kReach); x++) {
    const int slot = drawn[x] & 0xff, away = x < middle ? middle - 1 - x : x - middle;
    // A color the game has just changed, for a flash or a fade, is not one of the two areas any more.
    if (slot >= kSlots || !shown->is_moved[slot] || (ppu->cgram[slot] & kColorMask) != (s_own[slot] & kColorMask)) continue;
    Move(pixels + x * 4, shown->apart[slot], red, (kReach - away) * along, ppu->brightness);
  }
}

void GameHook_SeamColorLine(const Ppu *ppu, int y, uint8 *pixels, int red) {
  if (red != 0) SeamVeil_Line(ppu, y, pixels);
  if (!s_is_near) return;
  int left, top;
  SeamColors_Corner(ppu, &left, &top);
  for (int i = 0; i < s_count; i++) {
    const int along = Along(s_shown[i].seam, top + y);
    if (along > 0) MoveLine(ppu, &s_shown[i], left, along, pixels, red);
  }
}
