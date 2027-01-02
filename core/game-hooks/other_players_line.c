/* @layer core-game-hooks @kind native */
// One line of the other players' pixels, written into the sprite line the PPU is building.
//
// They follow the PPU's own rule: a pixel lands where no earlier sprite has one, and its entry carries the
// same priority and layer type as an OAM entry's would, so backgrounds, windows and color math treat it as
// one. Only the color is kept elsewhere. A sprite pixel's entry has no room for more palettes, so the color
// itself goes into a second line, which the PPU looks at only on a line where another player was drawn.
// They stand outside the hardware's count of sprites per line, so nobody's visit makes an enemy flicker.
#include "game_hooks_internal.h"
#include "other_players.h"
#include "light_scene.h"
#include "fluid/smoke_cover.h"

enum {
  kMaxSprites = kOtherPlayers_Max * kPose_Entries,
  kMaxRanges = 3 + kSmoke_Max + 2 + 1,  // the last for the bird
  kOwnColor = 0x8000,
  kFrontmost = 0xe000,
};

bool g_other_players_in_frame, g_other_players_on_line;
uint16 g_other_players_color[kPpuXPixels];

enum { kStep_None,
       kStep_Lift,
       kStep_Lay };

static OtherSprite s_sprites[kMaxSprites];
static OtherRange s_ranges[kMaxRanges];
static int s_sprite_count, s_range_count;
static PpuZbufType s_lifted[kPpuXPixels];  // the pictures' pixels of this line
static uint16 s_lifted_color[kPpuXPixels];

void OtherLine_Begin(void) {
  s_sprite_count = s_range_count = 0;
  g_other_players_in_frame = g_other_players_on_line = false;
}

int OtherLine_Count(void) { return s_sprite_count; }

OtherSprite *OtherLine_All(void) { return s_sprites; }

OtherSprite *OtherLine_Add(void) {
  return s_sprite_count < kMaxSprites ? &s_sprites[s_sprite_count++] : NULL;
}

// The PPU stops at each place once on its way through the OAM, so they stand in that order.
static void AddRange(const OtherRange *range) {
  if (s_range_count == kMaxRanges) return;
  int slot = s_range_count++;
  for (; slot > 0 && s_ranges[slot - 1].at > range->at; slot--) s_ranges[slot] = s_ranges[slot - 1];
  s_ranges[slot] = *range;
  g_other_players_in_frame = true;
}

void OtherLine_Range(int at, int from, int to) {
  if (from != to) AddRange(&(OtherRange){.at = at, .from = from, .to = to});
}

void OtherLine_Picture(int at, const OtherPicture *picture) {
  AddRange(&(OtherRange){.at = at, .picture = *picture});
}

void OtherLine_KeepInFront(int at, int words) {
  AddRange(&(OtherRange){.at = at, .step = kStep_Lift});
  AddRange(&(OtherRange){.at = at + words, .step = kStep_Lay});
}

static void StartLine(void) {
  if (g_other_players_on_line) return;
  g_other_players_on_line = true;
  memset(g_other_players_color, 0, sizeof(g_other_players_color));
  memset(s_lifted, 0, sizeof(s_lifted));
}

static void DrawSprite(Ppu *ppu, const OtherSprite *sprite, int row, int x) {
  if (sprite->flip_y) row = sprite->size - 1 - row;
  for (int col = 0; col < sprite->size; col += 8) {
    int used = sprite->flip_x ? sprite->size - 1 - col : col;
    const uint16 *tile = sprite->cells[(row >> 3) * 2 + (used >> 3)] + (row & 7);
    const uint32 plane = tile[0] | (uint32)tile[8] << 16;
    int from = x + col + kPpuExtraLeftRight;
    for (int px = IntMax(-from, 0), end = IntMin(kPpuXPixels - from, 8); px < end; px++) {
      uint32 bits = plane >> (sprite->flip_x ? px : 7 - px);
      int pixel = (bits & 1) | ((bits >> 7) & 2) | ((bits >> 14) & 4) | ((bits >> 21) & 8);
      PpuZbufType *dst = &ppu->objBuffer.data[from + px];
      if (pixel == 0 || (*dst & 0xff) != 0) continue;
      StartLine();
      *dst = (PpuZbufType)(sprite->z + pixel);
      g_other_players_color[from + px] = kOwnColor | sprite->colors[pixel];
      if (g_light_owner_line != NULL) g_light_owner_line[from + px] = (uint8)(kLightOwner_Others + sprite->player);
    }
  }
}

static void DrawPicture(Ppu *ppu, const OtherPicture *picture, int row, int x) {
  if (row < 0 || row >= picture->side) return;
  const uint8 *pixels = picture->pixels + row * picture->side;
  const int from = x + kPpuExtraLeftRight;
  for (int px = IntMax(-from, 0), end = IntMin(kPpuXPixels - from, picture->side); px < end; px++) {
    PpuZbufType *dst = &ppu->objBuffer.data[from + px];
    if (pixels[px] == 0 || (*dst & 0xff) != 0) continue;
    StartLine();
    const int color = pixels[px] & ~kSmoke_Over, z = picture->z + color;
    *dst = s_lifted[from + px] = (PpuZbufType)(pixels[px] & kSmoke_Over ? (z & 0xfff) | kFrontmost : z);
    g_other_players_color[from + px] = kOwnColor | picture->colors[color];
    if (g_light_owner_line != NULL) g_light_owner_line[from + px] = kLightOwner_Air;
  }
}

// Takes the pictures' pixels off the line, so that the entries to come find it free, and lays them back around those.
static void MovePictures(Ppu *ppu, bool is_lift) {
  if (!g_other_players_on_line) return;
  for (int px = 0; px < kPpuXPixels; px++) {
    if (s_lifted[px] == 0) continue;
    PpuZbufType *dst = &ppu->objBuffer.data[px];
    if (is_lift) {
      *dst = 0;
      s_lifted_color[px] = g_other_players_color[px];
      g_other_players_color[px] = 0;
    } else if ((*dst & 0xff) == 0) {
      *dst = s_lifted[px];
      g_other_players_color[px] = s_lifted_color[px];
    }
  }
}

int GameHook_OtherPlayersLine(Ppu *ppu, int line, int at) {
  if (at == 0) g_other_players_on_line = false;
  int own = OtherPlayers_Own().slot;
  bool fixed = ppu->lockShiftSomeFixed && ppu->oamLockFixed[own];
  int shift_x = fixed ? 0 : ppu->cameraLockShiftX, shift_y = fixed ? 0 : ppu->cameraLockShiftY;
  for (int r = 0; r < s_range_count; r++) {
    if (s_ranges[r].at > at) return s_ranges[r].at;
    if (s_ranges[r].at < at) continue;
    const OtherPicture *picture = &s_ranges[r].picture;
    if (picture->pixels != NULL) DrawPicture(ppu, picture, line - picture->y - shift_y, picture->x + shift_x);
    if (s_ranges[r].step != kStep_None) MovePictures(ppu, s_ranges[r].step == kStep_Lift);
    for (int i = s_ranges[r].from; i < s_ranges[r].to; i++) {
      const OtherSprite *sprite = &s_sprites[i];
      int row = line - sprite->y - shift_y;
      if (row >= 0 && row < sprite->size) DrawSprite(ppu, sprite, row, sprite->x + shift_x);
    }
  }
  return 0;
}
