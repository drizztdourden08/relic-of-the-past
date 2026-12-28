/* @layer core-game-hooks @kind native */
#ifndef ZELDA3_GBA_ALTTP_H_
#define ZELDA3_GBA_ALTTP_H_

#include "src/types.h"
#include "gba_asset_index.generated.h"

extern const uint8 *g_gba_alttp_asset_ptrs[kGbaAlttpAssetCount];
extern uint32 g_gba_alttp_asset_sizes[kGbaAlttpAssetCount];

// "Available" is about the data: the supplement container is loaded. "Enabled" is the
// player's choice. Both must hold before anything appears in the world, so that a user
// who owns the second cartridge but leaves the option off still gets an untouched
// overworld, not a hole in it.
void GbaAlttp_SetExtraDungeonEnabled(bool enabled);
bool GbaAlttp_IsExtraDungeonEnabled(void);

bool GbaAlttp_IsAvailable(void);
bool GbaAlttp_IsPalaceActive(void);
bool GbaAlttp_IsPalaceRoom(uint16 room);
const uint8 *GbaAlttp_GetRoomHeader(uint16 room);
const uint16 *GbaAlttp_GetRoomDoors(uint16 room);

/* The dungeon page of the room grid (ids 0x200-0x2FF): its own address space. */
bool GbaAlttp_IsBankRoom(uint16 room);
/* Per-room save word, bank-aware; bank-0 ids resolve to the original array. */
uint16 *SaveDungInfoFor(int room);
void GameHook_BankSaveStore(int sram_offset);
void GameHook_BankSaveLoad(int sram_offset);
/* A file erased or copied on the file screen: its stored block follows it. */
void GameHook_BankSaveErase(int slot);
void GameHook_BankSaveCopy(int to_slot, int from_slot);
/* The dungeon's own per-file flags, kept with the bank. Always clear without the extra dungeon. */
enum { kGbaPalaceFlagGatePaid = 1 };
bool GbaAlttp_PalaceFileFlag(uint16 flag);
void GbaAlttp_SetPalaceFileFlag(uint16 flag, bool on);
void GbaAlttp_SanitizeSaveBank(void);
void GbaAlttp_PatchTransAuxStaging(void);
void GbaAlttp_PinCameraBounds(void);
bool GbaAlttp_LoadBakedRoom(void);
bool GbaAlttp_IsBakedRoomActive(void);
bool GbaAlttp_SkipAttrLoadForVoidRoom(void);
void GbaAlttp_ApplyBakedAttrOverlay(void);
void GbaAlttp_MirrorWaterRoomCollision(void);
void GbaAlttp_ArmTeleportArrival(uint8 entering_left);
void GbaAlttp_PlaceTeleportArrival(void);
bool GbaAlttp_TeleportArrivalHoldsPlayer(void);
bool GbaAlttp_TeleportLandingSnap(void);
bool GbaAlttp_TeleportWalkTarget(uint8 *target);
void GbaAlttp_TeleportArrivalDone(void);
uint8 GbaAlttp_AdjustSpriteOamFlags(uint8 charnum, uint8 flags);
void GbaAlttp_FilterRoomTags(uint8 *first, uint8 *second);
bool GbaAlttp_ApplyWaterCurrent(void);
bool GbaAlttp_WaterCurrentCarries(void);
void GbaAlttp_ApplyDungeonGraphics(void);
void GbaAlttp_SelectDungeonSpriteSheets(uint8 *slot0, uint8 *slot1, uint8 *slot2, uint8 *slot3);

// Fills attributes_for_tile[0x140..0x1bf] from this dungeon's own bank, returning false when
// it does not apply so the caller falls back to the base game's table. Collision is DERIVED
// from that array per drawn tile, so supplying the bank is what lets the engine's own
// attribute pass produce this dungeon's collision instead of a shipped map.
bool GbaAlttp_ApplyDungeonTileAttr(void);

// Room-scoped lists in the engine's own format, or NULL to fall back to the base table.
const uint8 *GbaAlttp_GetRoomSprites(uint16 room);
const uint8 *GbaAlttp_GetRoomSecrets(uint16 room);

// INTERIM. Stamps the entrance chamber's transit strip, which a door record would otherwise
// stamp. Goes away with the interim doorway it exists for.
void GbaAlttp_ApplyAnimatedTiles(void);

/* Splice this dungeon's torch entries onto the engine's torch table, then register a baked
   room's torches from it - the object pass the baked path returns before ever reaching. */
void GbaAlttp_AppendTorchData(void);
void GbaAlttp_RegisterBakedTorches(uint16 room);
uint16 GbaAlttp_TorchDataOffset(uint16 offset);

/* Is one of the loaded room's torches burning, and how fast its water animates as a result. */
bool GbaAlttp_RoomTorchLit(void);
uint8 GbaAlttp_AnimationPeriod(uint8 vanilla);
bool GbaAlttp_IsWaterRoom(void);
/* Forget the last room's current; the room loader calls it before a room's own effect runs. */
void GbaAlttp_ResetWaterRoom(void);

/* Shade the player while he is under; a no-op the rest of the time. */
void GbaAlttp_SyncDiveTint(void);
void GbaAlttp_ApplyDungeonPalette(void);
bool GbaAlttp_RoomHasFixtures(void);
void GbaAlttp_ApplyPyramidEntrance();

// The engine recognises an overworld doorway by the pair of lower 8x8 tiles in the cell at
// the player's feet, matched against a fixed list. The wall the extra opening is cut into is
// built from a course that is not on that list, so this reports the pair belonging to the
// cells that opening draws. The position table still decides where anything actually opens.
bool GbaAlttp_IsExtraEntranceTilePair(uint16 lower_left, uint16 lower_right);

// Dialogue the base game has no entry for is served from the second cartridge's own text. A
// request the base set answers, and every request without the extra dungeon, is left alone.
void GbaAlttp_ServeDialogueText(MemBlk *text);

// The extra dungeon's gatekeeper takes over the story seller's two routines inside that
// dungeon. Each returns false, having done nothing, everywhere else.
bool GbaAlttp_GatekeeperPrep(int k);
bool GbaAlttp_GatekeeperMain(int k);

// Shows the extra dungeon's name when the entry spotlight has opened on one of its rooms.
void GbaAlttp_ShowNameCard(void);

#endif
