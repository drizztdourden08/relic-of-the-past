/* @layer core-game-hooks @kind native */
#include "gba_dark_link_internal.h"

/**
 * What stands around the fight: the scene before it (cartridge routine 0x08124C28) and the
 * one after the last of the four is beaten (0x08124D04).
 *
 * Both are the cartridge's four swords flying, a picture that is not drawn here yet. The fight
 * starts at once, and the win marks the room as beaten the way the cartridge's scene does (its
 * room word at 0x03002CD8, bit 0x8000) and hands the menu back to the player.
 */
enum {
  kBossBeaten = 0x8000,
  kWinWait = 0x40,
};

bool GbaDarkLink_IntroScene(int k) {
  (void)k;
  return true;
}

void GbaDarkLink_StartWinScene(int k) {
  dl_state(k) = kDl_WinScene;
  dl_a(k) = 0;
  dl_timer(k) = kWinWait;
  dl_hidden(k) = 1;
  dl_untouchable(k) = 1;
  GbaDarkLink_Halt(k);
}

void GbaDarkLink_WinScene(int k) {
  if (dl_timer(k) != 0)
    return;
  dung_savegame_state_bits |= kBossBeaten;
  flag_block_link_menu = 0;
  GbaDarkLink_GiveRoomColoursBack();
  sprite_state[k] = 0;
}

void GbaDarkLink_DrawScene(int k) {
  (void)k;
}
