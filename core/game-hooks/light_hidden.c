/* @layer core-game-hooks @kind native */
// The body of the hidden player, for the light's mask (light_hidden.h).
#include "game_hooks_internal.h"
#include "light_hidden.h"
#include "light_parts.h"
#include "light_scene.h"
#include "player_draw_state.h"
#include "session_marks.h"
#include "src/player_oam.h"

extern uint8 g_link_hide_debug[6];

enum {
  kHide_Body = 1,
  kHide_ShadowAt = 5,  // g_link_hide_debug: where the shadow that stays begins, or below 0
  kShadowPieces = 2,
  kOamSlots = 128,
  kUnwritten = 0x80,
  kHiddenY = 0xf0,
  kPlaneTwo = 8,
};

typedef struct Piece {
  LightPart part;
  uint8 low_x, low_y, high, wide, prio;
  uint16 look;
} Piece;

static Piece s_piece[kPlayerDraw_Pieces];
static int s_count, s_first;
static uint8 s_frame;
static SESSION_MARK bool s_has, s_drawing;
static uint8 s_row[kPpuXPixels];

static bool LeavesTheShadow(void) {
  return (g_link_hide_debug[0] & kHide_Body) && (int8)g_link_hide_debug[kHide_ShadowAt] >= 0;
}

static void Take(int shadow) {
  s_count = 0;
  s_first = sort_sprites_offset_into_oam_buffer >> 2;
  for (int i = 0; i < kPlayerDraw_Pieces; i++) {
    const OamEnt *entry = &oam_buf[s_first + i];
    const uint8 high = bytewise_extended_oam[s_first + i];
    const bool is_shadow = i >= shadow && i < shadow + kShadowPieces;
    if (is_shadow || (high & kUnwritten) || entry->y == kHiddenY) continue;
    s_piece[s_count++] = (Piece){
      .low_x = entry->x,
      .low_y = entry->y,
      .high = high & 3,
      .wide = g_oam_x_high[s_first + i],
      .prio = (entry->flags >> 4) & 3,
      .look = (uint16)(entry->charnum | entry->flags << 8),
    };
  }
}

void LightHidden_Note(void) {
  if (s_drawing) return;
  s_has = (g_light_scene_flags & kLightScene_Record) && LeavesTheShadow();
  if (!s_has) return;
  const int shadow = g_link_hide_debug[kHide_ShadowAt];
  PlayerDraw_Keep();
  link_cape_mode = countdown_for_blink = 0;
  memset(bytewise_extended_oam, kUnwritten, kOamSlots);
  s_drawing = true;
  LinkOam_Main();
  s_drawing = false;
  Take(shadow);
  PlayerDraw_PutBack();
  s_frame = frame_counter;
}

bool LightHidden_Begin(const Ppu *ppu) {
  if (s_frame != frame_counter) s_has = false;
  if (!s_has) return false;
  for (int i = 0; i < s_count; i++) {
    Piece *p = &s_piece[i];
    p->part = LightParts_Of(ppu, s_first, (LightEntry){p->low_x, p->low_y, p->high, p->wide, p->look});
  }
  return s_count != 0;
}

static bool HasPixel(const Ppu *ppu, const LightPart *part, int column, int line) {
  if (part->flip & kLightPart_FlipX) column = part->size - 1 - column;
  if (part->flip & kLightPart_FlipY) line = part->size - 1 - line;
  const int word = part->cell + (column >> 3) * 16 + (line >> 3) * 256 + (line & 7);
  const uint16 planes = ppu->vram[word & 0x7fff] | ppu->vram[(word + kPlaneTwo) & 0x7fff];
  return ((planes | planes >> 8) >> (7 - (column & 7))) & 1;
}

const uint8 *LightHidden_Row(const Ppu *ppu, int row) {
  const int width = 256 + ppu->extraLeftRight * 2;
  bool any = false;
  if (!s_has) return NULL;
  for (int i = 0; i < s_count; i++) {
    const LightPart *part = &s_piece[i].part;
    const int line = row - part->y;
    if (line < 0 || line >= part->size) continue;
    if (!any) memset(s_row, 0, (size_t)width);
    any = true;
    for (int column = 0; column < part->size; column++) {
      const int x = part->x + column;
      if (x >= 0 && x < width && !s_row[x] && HasPixel(ppu, part, column, line)) s_row[x] = 1 + s_piece[i].prio;
    }
  }
  return any ? s_row : NULL;
}
