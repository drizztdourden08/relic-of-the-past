/* @layer core-game-hooks @kind native */
// The two banks of songs the chip holds in turn, and the song it begins with (song_banks.c).
#ifndef GAME_HOOKS_SONG_BANKS_H
#define GAME_HOOKS_SONG_BANKS_H

#include "src/types.h"

// audio.c ZeldaPlayMsuAudioTrack: |ctrl| is a song or an order to the player (0xf0 and up). Gives back what
// the chip gets.
uint8 GameHook_SongToPlay(uint8 ctrl);

#endif  // GAME_HOOKS_SONG_BANKS_H
