/* @layer core-game-hooks @kind native */
// Play together, the test for level 3: one room whose enemies two games share.
//
// The game runs its enemies, draws them and lets them hurt the player in one go. Here the three are apart:
//   the turn (room_enemies_turn.c)   what the enemies do, from nothing but their own tables, the shared dice, a
//                                    shared frame number and where each player stands. It can be run by one game
//                                    for both, or by both with the same answer, and run again from an older state.
//   the frame (room_enemies_frame.c) draws the enemies as the tables have them and tries this player's blows and
//                                    their touch. A blow is only reported; the turn's owner applies it.
// Who runs the turn, and with what, is the host's business (packages/play-together/src/enemies).
//
// Works only with Developer Tools and the gate of shared progress on, so Vanilla Safe strips it.
#ifndef GAME_HOOKS_ROOM_ENEMIES_H
#define GAME_HOOKS_ROOM_ENEMIES_H

#include "src/types.h"

enum {
  kRoomEnemies_Slots = 16,
  kRoomEnemies_Columns = 60,  // the tables with one byte a slot
  kRoomEnemies_Singles = 14,  // the dice, the prize counters and the room's defeated enemies
  kRoomEnemies_Bytes = kRoomEnemies_Slots * kRoomEnemies_Columns + kRoomEnemies_Singles,
  kRoomEnemies_PlayerBytes = 8,
  kRoomEnemies_HitBytes = 10,
};

// Where one player stands, as the enemies need it. Packed in this order.
typedef struct RoomPlayer {
  uint16 x, y;
  uint8 z, floor, facing, flags;
} RoomPlayer;

enum { kRoomPlayer_Here = 1,
       kRoomPlayer_Caped = 2 };

bool RoomEnemies_Open(void);
void RoomEnemies_Pack(uint8 *out);
void RoomEnemies_Unpack(const uint8 *in);
void RoomEnemies_ReadPlayer(RoomPlayer *out);
// Forgets the blows that wait for an answer and those not reported yet.
void RoomEnemies_ForgetHits(void);

// sprite.c Sprite_Main, before its loop over the slots: true when this hook did the slots' work itself.
bool GameHook_RoomEnemies(void);
// sprite.c Sprite_ReturnIfInactive and Sprite_ReturnIfPaused: true while a handler may only draw.
bool GameHook_EnemyDrawsOnly(void);

#endif  // GAME_HOOKS_ROOM_ENEMIES_H
