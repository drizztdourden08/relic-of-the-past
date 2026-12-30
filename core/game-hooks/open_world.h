/* @layer core-game-hooks @kind native */
// The switches of a play mode in which the whole world stands open: hide and seek, and any round like
// it. They are set by the round and never by a setting. Every switch is one bit of the WRAM byte
// kRam_OpenWorld (features.h), so a save state carries what a frame ran under and a replay repeats
// it. A clear byte is the game as it shipped: each hook below then hands back what the vendored code
// gave it and touches nothing. Vanilla Safe keeps the byte clear (OpenWorld_WantedByte).
#ifndef OPEN_WORLD_H
#define OPEN_WORLD_H

#include "src/types.h"

enum {
  kOpenWorld_Doors = 1,        // every door, shutter, lock and cracked wall loads as a plain doorway
  kOpenWorld_Dam = 2,          // the dam stays open through screen changes and flights
  kOpenWorld_NoBarriers = 4,   // the two shelves, the woodcutters and the tower's barrier stay away
  kOpenWorld_NoEnemies = 8,    // no enemy, boss or trap comes into play; people, signs and items stay
  kOpenWorld_NoHarm = 16,      // a touch or a fall takes nothing and moves nobody
  kOpenWorld_DarkFlute = 32,   // the flute calls the bird in the dark world too
  kOpenWorld_Floors = 64,      // crystal pegs lie down, cracked floors are open, push blocks are gone
  kOpenWorld_NoLastRoom = 128, // no fall leads into the last room, which has no way out
  kOpenWorld_All = 255,
};

// Whether switch |bit| is on in the frame that runs.
bool OpenWorld_On(uint8 bit);

// The byte this frame should hold: what the host asked for, or 0 under Vanilla Safe. Read by the
// vendored table kCheatWramSlots (zelda_rtl.c), which writes it into WRAM and into the replay log.
uint8 OpenWorld_WantedByte(void);

// The type a door of the room's object list is drawn and registered as: |door_type|, or the plain
// doorway of its kind (open_world_doors.c). Call site: dungeon.c, RoomData_DrawObject_Door.
uint8 GameHook_OpenDoorType(uint8 door_type);

// Right after the game shut the dam: opens it again, for the switch above and in a seed whose lever was
// pulled (open_world_doors.c). Call sites: overworld.c,
// Module09_LoadAuxGFX, and messaging.c, FluteMenu_LoadSelectedScreen.
void GameHook_KeepDamOpen(void);

// Whether the crystal pegs lie down. When they do, every peg of the loaded room is laid down, so a
// flip has nothing left to turn (open_world_floors.c). Call sites: dungeon.c, Dungeon_LoadDoorAttribute
// and Dungeon_FlipCrystalPegAttribute.
bool GameHook_PegsLieDown(void);

// The picture offsets of the two peg colours, |*x| and |*y|: as given, or both the lowered one. Call
// site: dungeon.c, Dungeon_UpdatePegGFXBuffer.
void GameHook_PegPictures(int *x, int *y);

// Whether cracked floors are drawn as the hole under them. Call site: dungeon.c, RoomDraw_BombableFloor.
bool GameHook_FloorsLieOpen(void);

// Whether the push blocks of a room are left out. Call site: dungeon.c, Dungeon_DrawObjects' block list.
bool GameHook_BlocksStayOut(void);

// Takes sprite |k| out of play before it runs, when a switch keeps its type away (open_world_sprites.c).
// Call site: sprite.c, Sprite_ExecuteSingle.
void GameHook_SpriteStaysOut(int k);

// Whether the overlords, the invisible spawners of enemies and traps, stay idle. Call site:
// overlord.c, Overlord_Main.
bool GameHook_OverlordsStayOut(void);

// Whether contact with a harmful sprite passes without effect (open_world_harm.c). Call sites:
// sprite.c, Sprite_CheckDamageToLink_ignore_layer and Sprite_AttemptDamageToLinkPlusRecoil.
bool GameHook_TouchIsHarmless(void);

// Clears a blow and its shove before the player acts on them. Call site: player.c, Link_ControlHandler.
void GameHook_ShedHarm(void);

// Puts the player back on the ground beside the pit he is about to fall into, when the fall would only
// hurt him or would lead into the last room. False leaves the fall to the game. Call site: player.c,
// LinkState_Pits.
bool GameHook_PitIsSpared(void);

// Whether the flute is heard on the screen the player is on: |vendored|, or everywhere outdoors but
// the special areas (open_world_flute.c). Call site: player.c, LinkItem_Flute.
bool GameHook_FluteIsHeard(bool vendored);

// Where the bird takes the player from the Light World or the Dark World, with every rule of the mode or
// the seed counted: bits 0 to 7 the places of the Light World, bits 8 to 15 those of the Dark World.
uint16 OpenWorld_BirdPlacesFrom(bool dark);

// The screen landing spot |k| of the bird is on: |vendored|, or its twin in the dark world, where one
// spot also moves clear of a wall. Call site: overworld.c, Overworld_LoadBirdTravelPos.
uint16 GameHook_BirdLanding(int k, uint16 vendored);

#endif  // OPEN_WORLD_H
