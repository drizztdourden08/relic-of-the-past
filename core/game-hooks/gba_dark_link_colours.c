/* @layer core-game-hooks @kind native */
#include "gba_dark_link_internal.h"

#include <string.h>

/**
 * The colours of the last boss.
 *
 * The cartridge keeps one sixteen colour row per phase (0x0817D6A0) and loads it over the
 * boss's own sprite row. The port gives it sprite row 0, which nothing else in the room draws
 * with while the fight runs, and puts the room's own colours back when the fight is over.
 */

enum {
  kFirstObjRow = 0x80,
  kRowColours = 16,
};

static uint16 s_room_row[kRowColours];
static bool s_room_row_kept;

static void PutRow(const void *colours) {
  memcpy(main_palette_buffer + kFirstObjRow, colours, sizeof(s_room_row));
  memcpy(aux_palette_buffer + kFirstObjRow, colours, sizeof(s_room_row));
  flag_update_cgram_in_nmi = 1;
}

// The one in the room keeps its colours while it spins out, though the count has moved on.
void GbaDarkLink_ShowColours(int k) {
  uint8 shown = dl_phase(k) - (dl_state(k) == kDl_Defeat ? 1 : 0);
  const uint8 *colours = GbaDarkLink_Tables() + kDlTab_Palettes +
                         (shown < kDarkLinkPhases ? shown : kDarkLinkLastPhase) * sizeof(s_room_row);
  if (memcmp(main_palette_buffer + kFirstObjRow, colours, sizeof(s_room_row)) == 0)
    return;
  if (!s_room_row_kept) {
    memcpy(s_room_row, main_palette_buffer + kFirstObjRow, sizeof(s_room_row));
    s_room_row_kept = true;
  }
  PutRow(colours);
}

// A new arrival in the room finds the room's own colours, freshly loaded.
void GbaDarkLink_ForgetRoomColours(void) {
  s_room_row_kept = false;
}

void GbaDarkLink_GiveRoomColoursBack(void) {
  if (!s_room_row_kept)
    return;
  PutRow(s_room_row);
  s_room_row_kept = false;
}
