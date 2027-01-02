/* @layer core-game-hooks @kind native */
// Keeps and puts back what the player's draw writes (player_draw_state.h).
#include "game_hooks_internal.h"
#include "player_draw_state.h"

extern uint8 g_link_hide_debug[6];

enum {
  kLowRam = 0x2000,
  kCounters = 0xc00d,
  kCounterBytes = 10,
  kOamSlots = 128,
  kHideDebugBytes = 6,
};

static struct {
  uint8 low_ram[kLowRam];
  uint8 counters[kCounterBytes];
  uint8 x_high[kOamSlots];
  uint8 player_slots[kOamSlots];
  uint8 hide_debug[kHideDebugBytes];
} s_kept;

void PlayerDraw_Keep(void) {
  memcpy(s_kept.low_ram, g_ram, kLowRam);
  memcpy(s_kept.counters, g_ram + kCounters, kCounterBytes);
  memcpy(s_kept.x_high, g_oam_x_high, kOamSlots);
  memcpy(s_kept.player_slots, g_oam_player, kOamSlots);
  memcpy(s_kept.hide_debug, g_link_hide_debug, kHideDebugBytes);
}

void PlayerDraw_PutBack(void) {
  memcpy(g_ram, s_kept.low_ram, kLowRam);
  memcpy(g_ram + kCounters, s_kept.counters, kCounterBytes);
  memcpy(g_oam_x_high, s_kept.x_high, kOamSlots);
  memcpy(g_oam_player, s_kept.player_slots, kOamSlots);
  memcpy(g_link_hide_debug, s_kept.hide_debug, kHideDebugBytes);
}
