/* @layer core-game-hooks @kind native */
// What one more call of the player's own draw (LinkOam_Main) touches, kept and put back around it. The last
// boss of the second cartridge is drawn that way (gba_dark_link_draw.c), and a hidden player for the light
// (light_hidden.c).
#ifndef GAME_HOOKS_PLAYER_DRAW_STATE_H
#define GAME_HOOKS_PLAYER_DRAW_STATE_H

enum { kPlayerDraw_Pieces = 12 };

// One pair at a time; a second Keep before the PutBack loses the first.
void PlayerDraw_Keep(void);
void PlayerDraw_PutBack(void);

#endif  // GAME_HOOKS_PLAYER_DRAW_STATE_H
