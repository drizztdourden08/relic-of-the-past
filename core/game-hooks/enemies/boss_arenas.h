/* @layer core-game-hooks @kind native */
// Another boss than the usual one in a boss room, from the seed (boss_arenas.c, boss_arena_sprites.c).
#ifndef ENEMIES_BOSS_ARENAS_H
#define ENEMIES_BOSS_ARENAS_H

#include "src/types.h"

typedef enum BossKind {
  kBoss_None = -1,
  kBoss_Armos,
  kBoss_Lanmolas,
  kBoss_Moldorm,
  kBoss_Helmasaur,
  kBoss_Arrghus,
  kBoss_Mothula,
  kBoss_Blind,
  kBoss_Kholdstare,
  kBoss_Vitreous,
  kBoss_Trinexx,
  kBosses,
} BossKind;

typedef struct BossArena {
  uint16 room;
  int8 usual;       // the BossKind the game puts there
  uint8 corner_x;   // left edge of the 16 by 16 tiles the fight fills, in 16 pixel tiles
  uint8 corner_y;
  uint8 free_row;   // a background colour row the room does not use
} BossArena;

typedef struct BossHome {
  uint16 room;
  uint8 corner_x;
  uint8 corner_y;
  uint8 types[3];  // the sprites that are the boss, 0 for none
  uint8 overlord;  // the one that leads the fight, 0 for none
} BossHome;

// The arena of room |room|, NULL for any other room.
const BossArena *BossArena_Of(uint16 room);

// Where |boss| lives in the game, and what it is made of.
const BossHome *BossArena_HomeOf(BossKind boss);

// The boss that stands in room |room| in place of the usual one, kBoss_None when the usual one does.
BossKind BossArena_GuestIn(uint16 room);

// dungeon.c, Dungeon_LoadHeader: the guest's pictures and colours for the room about to load.
void GameHook_ArenaHeader(void);

// sprite.c, Dungeon_LoadSprites: the room's list with the guest in it, or |vendored| as it is.
const uint8 *GameHook_ArenaSprites(uint16 room, const uint8 *vendored);

// The colours and characters of a room with a guest when Link comes or goes by a door (boss_arena_scroll.c).
void BossArena_Scroll(void);

// gba_dungeon_gfx.c: the sprite colours of a guest in a room of the palace.
void BossArena_SpriteColours(void);

// Whether |boss| fights as a guest in the room Link is in, or the room's usual boss gave way to one.
bool GameHook_IsGuestHere(BossKind boss);
bool GameHook_GuestIsHere(void);

// sprite.c, Sprite_ExecuteSingle: true while a part of a guest waits for Link to stand in its square. A
// guest that was knocked out of the square comes back to its edge.
bool GameHook_GuestRests(int k);

// The background picture of Kholdstare's ice and Trinexx's body (boss_arena_shell.c).
void GameHook_ShellCells(void);        // end of Dungeon_LoadRoom
void GameHook_ShellTiles(void);        // end of InitializeTilesets
void GameHook_ShellTilesStaged(void);  // end of PrepTransAuxGfx
void GameHook_ShellPalette(void);      // after the room's colours
int GameHook_ShellColours(void);      // the first colour of a guest's shell, 0 when the room's own is used
int GameHook_ShellColour(int i);      // the colour |i| that flashes when a head of Trinexx is stunned

#endif  // ENEMIES_BOSS_ARENAS_H
