/* @layer core-game-hooks @kind native */
// The world, the rooms and the creatures of the handheld version, each option in a file of its own.
// Every function gives the original answer while its option is 0. The numbers come from the routines
// and tables of the cartridge; the file of an option names them.
#ifndef HANDHELD_WORLD_H
#define HANDHELD_WORLD_H

#include "src/types.h"

typedef struct Ppu Ppu;

// ─── Creatures ───

/** True when a thing that lies in water shows no rings. Call site: sprite.c. */
bool GameHook_DropsFloat(void);
/** True when a bomb of the player shows no rings on shallow water. Call sites: ancilla.c. */
bool GameHook_BombLiesDry(void);
/** One frame of a talking tree that speaks first. True when it took the frame. Call site: sprite_main.c. */
bool GameHook_TreeSpeaksFirst(int k);
/** True while a dash leaves land mines alone. Call site: sprite_main.c. */
bool GameHook_DashPassesMine(void);
/** The desert's sand men come sooner. True when this took the frame. Call site: sprite_main.c. */
bool GameHook_SandManIsEager(int k);
/** True when the cave of the mimics holds Eyegores. Call site: sprite_main.c. */
bool GameHook_EyegoreIsReal(void);
/** What a bush of the kind "anything" gives, |kind| being the game's own pick. Call site: sprite.c. */
uint8 GameHook_RandomFind(uint8 kind);

// ─── Where creatures stand ───

/** The sprite list of a room. Call site: Dungeon_LoadSprites (sprite.c). */
const uint8 *GameHook_MovedRoomSprites(uint16 room, const uint8 *list);
/** Moves one creature of an area. True when it stays away. Call site: Overworld_LoadSprites (sprite.c). */
bool GameHook_MovedCreature(const uint8 *entry, uint8 *x, uint8 *y);

// ─── Rooms ───

/** The object list of a room. Call site: GetDungeonRoomLayout (dungeon.c). */
const uint8 *GameHook_HandheldRoom(int room, const uint8 *layout);
/** The header of the block room. Call site: Dungeon_LoadHeader (dungeon.c). */
void GameHook_IcePuzzleHeader(void);
/** The two blocks that lie in the other room. Call site: Dungeon_LoadRoom (dungeon.c). */
void GameHook_IcePuzzleBlocks(void);
/** The hidden things of a room. Call site: RevealPotItem (dungeon.c). */
const uint8 *GameHook_IceRoomSecrets(uint16 room, const uint8 *list);
/** The entrance of a fall the game does not know. Call site: Overworld_GetPitDestination (overworld.c). */
uint8 GameHook_UnknownFall(uint8 vendored);

// ─── The land ───

/** The tile at column |x|, line |y| of the world. Call site: tile_detect.c. */
uint8 GameHook_GraveLedge(uint16 x, uint16 y, uint8 tile);
/** The frames of one step of the shovel. Call site: LinkItem_Shovel (player.c). */
uint8 GameHook_ShovelStep(int step, uint8 vendored);
/** Draws the tiles of the handheld over the ground for one picture. Call sites: zelda_rtl.c. */
void GameHook_GroundTilesBegin(Ppu *ppu);
void GameHook_GroundTilesEnd(void);

// ─── The bird (ninth_landing.c) ───

enum {
  kNinth_Cursor = 8,  // its place in the order of the bird map
  kNinth_Place = 16,  // its number for the host, behind the eight places of both worlds
  kNinth_Area = 0x07,
};

/** Whether the bird of the Light World goes to Turtle Rock. */
bool NinthLanding_Open(void);
/** The same, from where the player stands. */
bool NinthLanding_Offered(void);
/** The place after a step on the bird map. Call site: FluteMenu_HandleSelection (messaging.c). */
uint8 GameHook_TurnLanding(uint8 cursor);
/** The bird map's own ways to place a mark, which are private to messaging.c. */
typedef struct MapMarks {
  bool (*place)(Point16U *at);
  void (*shift)(Point16U *at);
  void (*add)(int slot, uint8 big, uint8 flags, uint8 tile, uint16 x, uint16 y);
} MapMarks;
/** Its number on the bird map. Same call site. */
void GameHook_DrawNinthLanding(MapMarks marks);
/** Brings the player there. True when |k| was that place. Call site: FluteMenu_LoadTransport (overworld.c). */
bool GameHook_LandAtNinth(int k);

#endif  // HANDHELD_WORLD_H
