/* @layer core-game-hooks @kind native */
// What stirs the air beside walking: where Link stands, his blade while it swings or goes round, and
// every bomb that is going off. The host blows loose leaves about with it. Nothing here writes game
// memory and nothing runs unless the host asks, so the game is the same with and without it.
#include "game_hooks_internal.h"
#include "src/ancilla.h"

#define BOMB_ANCILLA 7
#define ANCILLA_SLOTS 10
#define SPIN_STATE 3
#define BUTTON_HELD 0x80
#define LAST_SWING_FRAME 8

enum { kBlow_LinkX,
       kBlow_LinkY,
       kBlow_Facing,
       kBlow_Sword,
       kBlow_SwingFrame,
       kBlow_IsSpinning,
       kBlow_Bombs,
       kBlow_BombWords = 3 };

static int s_facts[kBlow_Bombs + ANCILLA_SLOTS * kBlow_BombWords];

EMSCRIPTEN_KEEPALIVE
int *WasmBlowFacts(void) {
  bool is_swinging = (button_mask_b_y & BUTTON_HELD) && button_b_frames <= LAST_SWING_FRAME;
  s_facts[kBlow_LinkX] = link_x_coord;
  s_facts[kBlow_LinkY] = link_y_coord;
  s_facts[kBlow_Facing] = link_direction_facing >> 1;
  s_facts[kBlow_Sword] = link_sword_type < 5 ? link_sword_type : 0;
  s_facts[kBlow_SwingFrame] = is_swinging ? button_b_frames : 0;
  s_facts[kBlow_IsSpinning] = link_player_handler_state == SPIN_STATE;
  for (int i = 0; i < ANCILLA_SLOTS; i++) {
    int *bomb = s_facts + kBlow_Bombs + i * kBlow_BombWords;
    bomb[0] = ancilla_type[i] == BOMB_ANCILLA && ancilla_item_to_link[i] > 0;
    bomb[1] = ancilla_x_lo[i] | ancilla_x_hi[i] << 8;
    bomb[2] = ancilla_y_lo[i] | ancilla_y_hi[i] << 8;
  }
  return s_facts;
}
