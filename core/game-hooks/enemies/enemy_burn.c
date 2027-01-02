/* @layer core-game-hooks @kind native */
#include "../game_hooks_internal.h"
#include "enemy_burn.h"

typedef struct BurnTag {
  EnemyBurn burn;
  OamEnt entry;
  uint8 ext;
} BurnTag;

static BurnTag s_tags[128];
static bool s_enabled, s_has_tags, s_drawing;
EnemyBurn g_enemy_burn_slots[128];

// OBJ color zero is transparent in each row, so these unused colors can describe fire pixels
// while keeping the sprite's own priority and color-math eligibility.
static const uint16 kFireColors[] = {0x08c8, 0x06df, 0x2bdf};
static uint16 s_saved_colors[2][3];

EMSCRIPTEN_KEEPALIVE
void WasmSetEnemyBurn(int enabled) { s_enabled = enabled != 0; }

bool EnemyBurn_Swap(bool enabled) {
  const bool was = s_enabled;
  s_enabled = enabled;
  return was;
}

static bool IsEnabled(void) {
  return s_enabled && !(g_wanted_gate_words[3] & kFeatures3_VanillaSafe);
}

void EnemyBurn_Clear(void) {
  if (!s_has_tags) return;
  memset(s_tags, 0, sizeof(s_tags));
  s_has_tags = false;
}

void EnemyBurn_DrawBody(int k, void (*draw)(int)) {
  int elapsed = 24 - sprite_delay_main[k];
  if (!IsEnabled() || elapsed <= 1) {
    draw(k);
    return;
  }
  // Follow the stock death timer and finish the dissolve as the puff takes over.
  int threshold = elapsed * elapsed / 3;
  int x = cur_sprite_x - BG2HOFS_copy2;
  int y = cur_sprite_y - BG2VOFS_copy2 - sprite_z[k];
  OamEnt before[128];
  memcpy(before, oam_buf, sizeof(before));
  draw(k);
  for (int i = 0; i < 128; i++) {
    OamEnt *entry = &oam_buf[i];
    if (memcmp(entry, &before[i], sizeof(*entry)) == 0) continue;
    s_tags[i] = (BurnTag){
      .burn = {threshold, (int8)(entry->x - x), (int8)(entry->y - y)},
      .entry = *entry,
      .ext = bytewise_extended_oam[i] & 3,
    };
    s_has_tags = true;
  }
}

void EnemyBurn_Begin(Ppu *ppu) {
  // The Mode 7 background can use the OBJ palette rows as ordinary colors.
  if (!s_has_tags || !IsEnabled() || ppu->mode == 7) return;
  for (int i = 0; i < 128; i++) {
    const BurnTag *tag = &s_tags[i];
    if (!tag->burn.threshold) continue;
    const OamEnt *e = &tag->entry;
    int ext = (ppu->oam[0x100 + i / 8] >> (i % 8 * 2)) & 3;
    // The allocator can reuse a slot later in the frame.
    if (ppu->oam[i * 2] != (e->x | e->y << 8) || ppu->oam[i * 2 + 1] != (e->charnum | e->flags << 8) || ext != tag->ext)
      continue;
    g_enemy_burn_slots[i] = tag->burn;
    s_drawing = true;
  }
  if (!s_drawing) return;
  for (int group = 0; group < 2; group++) {
    for (int i = 0; i < 3; i++) {
      int color = 0x80 + group * 0x40 + i * 0x10;
      s_saved_colors[group][i] = ppu->cgram[color];
      ppu->cgram[color] = kFireColors[i];
    }
  }
}

void EnemyBurn_End(Ppu *ppu) {
  if (!s_drawing) return;
  for (int group = 0; group < 2; group++)
    for (int i = 0; i < 3; i++)
      ppu->cgram[0x80 + group * 0x40 + i * 0x10] = s_saved_colors[group][i];
  memset(g_enemy_burn_slots, 0, sizeof(g_enemy_burn_slots));
  s_drawing = false;
}
