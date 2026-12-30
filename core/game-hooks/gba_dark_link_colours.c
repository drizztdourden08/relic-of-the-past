/* @layer core-game-hooks @kind native */
#include "gba_dark_link_internal.h"
#include "session_marks.h"

#include <string.h>

/**
 * The colours of the last boss and of the four swords around its fight.
 *
 * The cartridge keeps one sixteen colour row per phase (0x0817D6A0) and loads it over the
 * boss's own sprite row. The port gives it sprite row 0. The four swords take the next four
 * rows, which the cartridge loads from 0x083BF978 (routine 0x081333E8). The room's own colours
 * of these five rows are kept at the first change and put back when the fight is over.
 */

enum {
  kFirstObjRow = 0x80,
  kRowColours = 16,
  kKeptRows = 5,
  kKeptColours = kKeptRows * kRowColours,
  kSwordRows = 4,
  kSwordColours = kSwordRows * kRowColours,
  kSwordFirstColour = 9,
  kSwordOwnColours = 7,
  kAllColours = 256,
  kChannelBits = 5,
  kChannelMax = 31,
  kChannels = 3,
  kFullWhite = 15,
};

static uint16 s_room_rows[kKeptColours];
static SESSION_MARK bool s_room_rows_kept;

static void PutColours(int first, const void *colours, int count) {
  if (!s_room_rows_kept) {
    memcpy(s_room_rows, main_palette_buffer + kFirstObjRow, sizeof(s_room_rows));
    s_room_rows_kept = true;
  }
  memcpy(main_palette_buffer + kFirstObjRow + first, colours, count * sizeof(uint16));
  memcpy(aux_palette_buffer + kFirstObjRow + first, colours, count * sizeof(uint16));
  flag_update_cgram_in_nmi = 1;
}

static bool ShowsColours(int first, const void *colours, int count) {
  return memcmp(main_palette_buffer + kFirstObjRow + first, colours, count * sizeof(uint16)) == 0;
}

// The one that is falling still wears its own colours: the phase counts up before it is gone.
void GbaDarkLink_ShowColours(int k) {
  uint8 shown = dl_phase(k) - (dl_state(k) == kDl_Defeat ? 1 : 0);
  const uint8 *colours = GbaDarkLink_Tables() + kDlTab_Palettes + (shown < kDarkLinkPhases ? shown : kDarkLinkLastPhase) * kRowColours * sizeof(uint16);
  if (!ShowsColours(0, colours, kRowColours))
    PutColours(0, colours, kRowColours);
}

// A sword's row holds colours 9 to 14 only. The rest of the row stays the room's, which the
// shadows under the swords are drawn with.
void GbaDarkLink_ShowSwordColours(void) {
  const uint8 *colours = GbaDarkLink_Tables() + kDlTab_SwordColours;
  for (int row = 0; row < kSwordRows; row++) {
    int first = (row + 1) * kRowColours + kSwordFirstColour;
    const uint8 *own = colours + (row * kRowColours + kSwordFirstColour) * sizeof(uint16);
    if (!ShowsColours(first, own, kSwordOwnColours))
      PutColours(first, own, kSwordOwnColours);
  }
}

void GbaDarkLink_HideSwordColours(void) {
  if (s_room_rows_kept)
    PutColours(kRowColours, s_room_rows + kRowColours, kSwordColours);
}

void GbaDarkLink_ForgetRoomColours(void) {
  s_room_rows_kept = false;
}

void GbaDarkLink_GiveRoomColoursBack(void) {
  if (!s_room_rows_kept)
    return;
  PutColours(0, s_room_rows, kKeptColours);
  s_room_rows_kept = false;
}

// The flash of the win (cartridge routines 0x08131FA4 and 0x08132344): the colours on show are
// the kept ones, each channel moved towards its top.
void GbaDarkLink_Whiten(uint8 strength) {
  for (int i = 0; i < kAllColours; i++) {
    uint16 from = aux_palette_buffer[i], to = 0;
    for (int channel = 0; channel < kChannels; channel++) {
      int value = from >> (channel * kChannelBits) & kChannelMax;
      value += (kChannelMax - value) * strength / kFullWhite;
      to |= value << (channel * kChannelBits);
    }
    main_palette_buffer[i] = to;
  }
  flag_update_cgram_in_nmi = 1;
}
