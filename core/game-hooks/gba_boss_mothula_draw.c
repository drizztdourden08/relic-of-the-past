/* @layer core-game-hooks @kind native */
/**
 * Room for three moths on the screen.
 *
 * The engine draws the moth boss into one fixed place of the sprite list, so of the boss and her
 * two copies only the last one drawn would show. In the arena each moth gets its own stretch of
 * the list, in slot order. The cartridge's shadow is one piece where the engine draws nine
 * (0x080FED20), which is what makes the three fit.
 */
#include "gba_boss.h"

#include "src/variables.h"
#include "src/sprite.h"

enum {
  kTypeMoth = 0x88,
  kEntriesPerMoth = 11,
  kOamEntryBytes = 4,
};

static int MothsBefore(int k) {
  int count = 0;
  for (int j = 0; j < k; j++)
    count += sprite_state[j] != 0 && sprite_type[j] == kTypeMoth;
  return count;
}

void GbaAlttp_BossMothOam(int k) {
  if (GbaBoss_ArenaRoom() != kGbaBossRoomMothula)
    return;
  int entries = MothsBefore(k) * kEntriesPerMoth;
  oam_cur_ptr += entries * kOamEntryBytes;
  oam_ext_cur_ptr += entries;
}

int GbaAlttp_BossMothLastShadow(int vanilla) {
  return GbaBoss_ArenaRoom() == kGbaBossRoomMothula ? 0 : vanilla;
}
