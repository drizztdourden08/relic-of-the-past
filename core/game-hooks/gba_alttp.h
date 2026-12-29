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
enum {
  kGbaPalaceFlagGatePaid = 1,
  /* The riddle quest's reward was taught on this file. */
  kGbaPalaceFlagTechnique = 2,
  /* A shield eater kept the mirror shield; the shield shop sells it back. */
  kGbaPalaceFlagMirrorShieldEaten = 4,
  /* The staff roll under way follows the palace's ending (gba_staff_roll.c). Not saved. */
  kGbaPalaceFlagStaffRoll = 8,
  /* Four-bit fields of the same word: the riddle the quest stands at, and what the basket
     holds. The cartridge does not save the basket's content, so neither does the port. */
  kGbaPalaceFieldRiddle = 4,
  kGbaPalaceFieldBasket = 8,
  /* What a spin attack under way is doing. It ends with the spin, so it is not saved. */
  kGbaPalaceFieldSpin = 12,
  kGbaPalaceFieldMask = 0xf,
  kGbaPalaceUnsavedBits = kGbaPalaceFlagStaffRoll | kGbaPalaceFieldMask << kGbaPalaceFieldBasket
    | kGbaPalaceFieldMask << kGbaPalaceFieldSpin,
};
bool GbaAlttp_PalaceFileFlag(uint16 flag);
void GbaAlttp_SetPalaceFileFlag(uint16 flag, bool on);
int GbaAlttp_PalaceFileField(int shift);
void GbaAlttp_SetPalaceFileField(int shift, int value);
void GbaAlttp_SanitizeSaveBank(void);
void GbaAlttp_PatchTransAuxStaging(void);
void GbaAlttp_PinCameraBounds(void);
bool GbaAlttp_LoadBakedRoom(void);
bool GbaAlttp_IsBakedRoomActive(void);
bool GbaAlttp_SkipAttrLoadForVoidRoom(void);
/* The dark room whose middle layer is a black sheet with the lamp cones cut out; kept each frame. */
bool GbaAlttp_IsDarkMaskRoom(void);
void GbaAlttp_KeepDarkMaskRoom(void);
void GbaAlttp_ApplyBakedAttrOverlay(void);
void GbaAlttp_MirrorWaterRoomCollision(void);
void GbaAlttp_ArmTeleportArrival(uint8 entering_left);
void GbaAlttp_PlaceTeleportArrival(void);
bool GbaAlttp_TeleportArrivalHoldsPlayer(void);
bool GbaAlttp_TeleportLandingSnap(void);
bool GbaAlttp_TeleportWalkTarget(uint8 *target);
void GbaAlttp_TeleportArrivalDone(void);
/* The sound of shutter |door|: |sound|, or none for one in a part of a palace room out of sight. */
uint8 GbaAlttp_ShutterSound(int door, uint8 sound);
/* The side chambers of the entrance corridor (gba_side_chambers.c): how far the current room's side
   doors stand in from its edge, whether a way leads into or beside the corridor, the page step of a
   player in a side doorway, the camera behind such a door, and the chest table of a room. Outside
   this dungeon each leaves the engine's value. */
int GbaAlttp_SideDoorsStandIn(void);
bool GbaAlttp_ArrivesBesideCorridor(void);
uint8 GbaAlttp_SideDoorStep(uint8 engine_step);
void GbaAlttp_CentreOnSideDoor(uint8 stop);
MemBlk GbaAlttp_ChestTable(uint16 room, MemBlk table);
/* This dungeon's place among the dungeon items (gba_dungeon_items.c): the number the item menu reads
   them with and the bit a map or a compass found here sets. */
uint16 GbaAlttp_DungeonItemPalace(uint16 palace_x2);
int GbaAlttp_DungeonItemBit(int engine_bit);
uint8 GbaAlttp_AdjustSpriteOamFlags(uint8 charnum, uint8 flags);
/* The same for the smoke and the spark of this dungeon's cannons. */
uint8 GbaAlttp_FixtureEffectOamFlags(uint8 flags);
void GbaAlttp_FilterRoomTags(uint8 *first, uint8 *second);
/* The tags and floor overlays this dungeon adds past the base game's tables. */
void GbaAlttp_RunRoomTags(void);
const uint8 *GbaAlttp_GetRoomOverlay(uint8 overlay);
/* Count a baked room's pots and in-room stairs through the engine's own object routines. */
void GbaAlttp_RegisterRoomObjects(uint16 room);
/* This dungeon's pushable blocks: behind the engine's own in its table, then drawn and counted. */
void GbaAlttp_AppendPushBlocks(void);
void GbaAlttp_RegisterPushBlocks(uint16 room);
/* An arrow breaks the pot under its tip. True when the arrow ended there. */
bool GbaAlttp_ArrowBreaksPot(int k);
/* With the level 4 sword a swing, the fire rod's shot and the red boomerang break pots here. */
bool GbaAlttp_SwordBreaksPots(void);
void GbaAlttp_ShotBreaksPot(int k);
/* True for a room of this dungeon whose pits hurt and return Link to the door. */
bool GbaAlttp_IsHurtPitRoom(uint16 room);
/* True when the file holds all four parts of the Four Sword. */
bool GbaAlttp_HasFourSwordParts(void);
/* Which altars of this dungeon were emptied (bits 0 to 3) and whether its last fight was won (0x10). */
uint8 GbaAlttp_PalaceDoneBits(void);
/* The last fight of this dungeon was won. */
void GbaAlttp_LastFightWon(void);
/* Runs the door prize tag of a boss room of this dungeon. False outside the dungeon. */
bool GbaAlttp_RunPrizeDoorTag(int k);
/* True for one of the four Four Sword items of a seed, while this dungeon is offered. */
bool GbaAlttp_IsSwordPartGrantId(uint8 item);
/* The receipt a Four Sword item is shown as. */
uint8 GbaAlttp_SwordPartPresentation(void);
/* A Four Sword item lying in the world: its picture in place of the receipt's, the colour row that
   picture reads and its shape. The last two answer the given value for any other item. */
void GbaAlttp_WriteSwordArtFor(uint8 grant_id);
uint8 GbaAlttp_SwordArtPaletteFor(uint8 grant_id, uint8 native);
uint8 GbaAlttp_SwordArtShapeFor(uint8 grant_id, uint8 native);
/* Gives a Four Sword item: the part's bit, and the receipt Link holds up. */
uint8 GbaAlttp_ResolveSwordPartGrant(uint8 item);
/* True while the receipt is a held up part of the Four Sword, which hands nothing else over. */
bool GbaAlttp_SwordReceiptPaysNothing(uint8 item);
/* Puts the sword's tiles in place of the receipt's while a part is held up. */
void GbaAlttp_SwordReceiptTilesDecoded(uint8 item);
/* The colour row of the receipt while a part is held up, else the given one. */
uint8 GbaAlttp_SwordReceiptPalette(uint8 item, uint8 native);
/* Closes a frame for the held up part and the altar's colours. */
void GbaAlttp_SwordFrameEnd(void);
/* Draws the four parts into the item menu's progress box. False outside this dungeon. */
bool GbaAlttp_DrawSwordPanel(uint16 *box);
/* What a host-drawn item menu shows of this dungeon: whether the player is in it, the sword parts
   held (four bits) and what the riddle quest's basket holds. All 0 without the dungeon. */
void GbaAlttp_FillMenuState(uint8 *out);
/* Keeps that panel's tiles and colours while the item menu is open. */
void GbaAlttp_MenuPartsFrameEnd(void);
/* Makes room beside the heart pieces for the riddle quest's basket. Nothing without a basket. */
void GbaAlttp_DrawBasketPlace(uint16 *box);
/* Puts the basket's sprites behind that room while the item menu is open. */
void GbaAlttp_BasketFrameEnd(void);
/* Puts the basket's tiles and colours in, after the engine's own uploads of the frame. */
void GbaAlttp_BasketTilesUploaded(void);
/* Runs the prize tag of a boss room of this dungeon. False outside the dungeon. */
bool GbaAlttp_RunPrizeTag(int k);
/* Answers for this dungeon's barrier whether it throws a blow back. False outside the dungeon. */
bool GbaAlttp_BarrierRepels(bool *repels);
/* The word of looked-under pots a room uses. */
int GbaAlttp_PotsRevealedIndex(uint16 room);
/* How long a torch burns once lit, in the engine's own counts. */
uint8 GbaAlttp_TorchBurnTime(uint8 vanilla);
/* True while a fade has left the room's colours black on screen. */
bool GbaAlttp_PictureIsFadedOut(void);
/* Puts the black picture back after a palette load, when it was black before. */
void GbaAlttp_KeepPictureFadedOut(bool faded_out);
/* Puts Link in the half of a palace room that a door inside the room scrolled to. */
void GbaAlttp_LandInScrolledHalf(void);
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
/* The cartridge's layout byte for a baked room: which quarters the camera treats as one. */
uint8 GbaAlttp_BakedRoomLayout(uint16 room);
/* Fill the engine's stair table from the objects the cartridge lists for a baked room. */
void GbaAlttp_RegisterBakedStairs(uint16 room);
/* The room the player comes from while a room loads (gba_teleport_arrival.c). */
uint16 GbaAlttp_RoomLeft(void);
/* The way between two rooms fades to black where the cartridge's does (gba_room_fade.c). */
void GbaAlttp_FadeBetweenRooms(void);
bool GbaAlttp_FadesInsideRoom(void);
bool GbaAlttp_WayFades(void);
bool GbaAlttp_AnimatedTilesWait(void);
void GbaAlttp_RunRoomFade(void);
void GbaAlttp_KeepSpritesBehindSheet(void);
int GbaAlttp_LampConeShiftX(uint8 direction);
int GbaAlttp_LampConeShiftY(uint8 direction);
bool GbaAlttp_RoomChangesInBlack(void);
/* A north or south door whose grid neighbour is not a palace room goes where the room's header says. */
void GbaAlttp_RetargetVerticalDoor(bool up);
uint16 GbaAlttp_TorchDataOffset(uint16 offset);

/* Is one of the loaded room's torches burning, and how fast its water animates as a result. */
bool GbaAlttp_RoomTorchLit(void);
uint8 GbaAlttp_AnimationPeriod(uint8 vanilla);
bool GbaAlttp_IsWaterRoom(void);
/* Forget the last room's current; the room loader calls it before a room's own effect runs. */
void GbaAlttp_ResetWaterRoom(void);

/* Shade the player while he is under; a no-op the rest of the time. */
void GbaAlttp_SyncDiveTint(void);
/* Draws the water room's roller and cannon balls under the surface, and the water itself while the
   screen scrolls away from it. Nothing in any other room. */
struct Ppu;
void GbaAlttp_BlendSpritesUnderWater(struct Ppu *ppu);
/* A scroll to another room starts: keeps the water of the room being left. */
void GbaAlttp_KeepLeftWater(void);
/* The wide view's own copy of that room's upper map reads the colours kept with it. */
void GbaAlttp_LendLeftWaterRow(uint16 *upper_map);
void GbaAlttp_ApplyDungeonPalette(void);
bool GbaAlttp_RoomHasFixtures(void);
void GbaAlttp_ApplyPyramidEntrance();

// The engine recognises an overworld doorway by the pair of lower 8x8 tiles in the cell at
// the player's feet, matched against a fixed list. The wall the extra opening is cut into is
// built from a course that is not on that list, so this reports the pair belonging to the
// cells that opening draws. The position table still decides where anything actually opens.
bool GbaAlttp_IsExtraEntranceTilePair(uint16 lower_left, uint16 lower_right);

// The four returning bosses are stronger in the extra dungeon's arenas. Each call below is a
// no-op outside those arenas, where the engine runs its own routines unchanged.
/* Run the arena's version of a boss sprite; true when it ran in place of the engine's routine. */
bool GbaAlttp_RunBossSprite(int k);
/* The arena's additions to a sprite the room just loaded. */
void GbaAlttp_BossAfterPrep(int k);
/* The music a boss room of this dungeon asks for on entry; true in all its rooms (gba_boss_music.c). */
bool GbaAlttp_BossRoomMusic(void);
/* The doors behind the player stay open until the second boss has spoken (gba_boss_blind_intro.c). */
bool GbaAlttp_DoorsWaitForBoss(void);
/* In the arenas a beaten boss is back on every visit. */
bool GbaAlttp_BossAlwaysReturns(void);
/* Whether a sword touch on this sprite shocks the player. */
bool GbaAlttp_BossZaps(int k);
/* The water walkers of the water boss draw from another sheet slot in his arena (gba_boss_arrghus.c). */
void GbaAlttp_BossWaterWalkerPictures(int k);
/* The armoured boss shows an eye on his bare face near the end of the fight (gba_boss_helmasaur_eye.c). */
/* Rows of a room that has no side walls go on into the wide view (gba_open_sides.c). |world| is the
   linear tilemap, |room_x| and |room_y| the cell in it where the room starts. */
void GbaAlttp_ContinueOpenSides(uint16 *world, int width, int room_x, int room_y, const uint16 *room);
/* The boss and her copies each draw into their own part of the sprite list, with a one piece
   shadow (gba_boss_mothula_draw.c). */
void GbaAlttp_BossMothOam(int k);
int GbaAlttp_BossMothLastShadow(int vanilla);
/* A struck copy of the moth boss bursts into bees, and a bee that is back at the boss is gone
   (gba_boss_mothula_bees.c). True when the engine's own handling must not run. */
bool GbaAlttp_BossCopyBursts(int k);
bool GbaAlttp_BossBeeIsHome(int k);
struct PrepOamCoordsRet;
void GbaAlttp_BossHelmasaurEye(int k, struct PrepOamCoordsRet *info);
/* Mark the arena as beaten in place of the engine's reward; true when it did. */
bool GbaAlttp_BossWinMarksRoom(void);
// Sprite types the cartridge added past the engine's table (gba_hosted_sprites.c). The room
// list keeps the cartridge's type; the loader swaps it for the engine type that hosts it.
uint8 GbaAlttp_HostSpriteType(uint8 type);
// True when sprite k is an added type and its own preparation ran.
bool GbaAlttp_InitHostedSprite(int k);
// True when sprite k is an added type and its own routine ran.
bool GbaAlttp_RunHostedSprite(int k);
// The cartridge's record of an added type: type, eight property bytes, sixteen damage classes.
const uint8 *GbaAlttp_HostedSpriteRecord(uint8 type);
void GbaAlttp_KeepHostedSpriteProperties(int k, const uint8 *record);
// An engine type in a room of this dungeon gets the cartridge's property bytes in place of
// the engine's. Does nothing in every other room and for a type no room of the dungeon lists.
void GbaAlttp_ApplyRoomSpriteProperties(int k);
// The damage class for the hit on sprite k: the cartridge's in a room of this dungeon where
// it differs, otherwise the engine's, which is passed in.
uint8 GbaAlttp_RoomSpriteDamageClass(int k, uint8 engine_class);
// Type 0xF6, the dungeon's last boss. Weak no-ops until the file that owns the fight defines them.
void GbaAlttp_Sprite_F6_Init(int k);
void GbaAlttp_Sprite_F6_Main(int k);
// The pose and frame of the player draw, changed only while the last boss is drawn as the player
// (gba_dark_link_draw.c).
void GbaAlttp_LinkPose(uint8 *pose, uint8 *frame);
// The size of a sprite's attack box. The engine's own unless the last boss is striking
// (gba_dark_link_strike.c).
uint8 GbaAlttp_AttackBoxSize(uint8 engine_size);
// Type 0xF8, the shield eater (gba_like_like.c).
void GbaAlttp_LikeLike_Init(int k);
void GbaAlttp_LikeLike_Main(int k);
// True when sprite k is the added type `type` in a room of this dungeon.
bool GbaAlttp_IsHostedSpriteType(int k, uint8 type);
// The cartridge's player state 0x1F, held by a shield eater. True means the state ran and
// the engine's handler table must not be used. False for every engine state.
bool GbaAlttp_RunHeldPlayerState(void);

// Overlords of this dungeon's rooms (gba_room_overlords.c). The cartridge numbers the
// overlords from 0x10 up differently; this turns a room list type into the engine's.
uint8 GbaAlttp_RoomOverlordType(uint8 type);
// True when overlord k is the falling floor path the cartridge added and its routine ran.
bool GbaAlttp_RunRoomOverlord(int k);

// The three sprite palette numbers of the room being loaded, as the cartridge's own table
// has them for the room's header palette (gba_room_sprite_palettes.c).
void GbaAlttp_SelectRoomSpritePalettes(void);

// The sprite rows this dungeon holds on the cartridge and the engine does not load indoors:
// the dark world's main set and the background colours repeated in sprite row 0. `background`
// is the room's background set, six rows of 16 colours.
void GbaAlttp_ApplyRoomSpriteRows(const uint8 *background);

// A sound by the cartridge's own number (gba_sound_ids.c). One with no pair in the engine is
// played from the cartridge's own samples, or stays silent when there are none.
bool GbaAlttp_FindSound(uint8 cartridge_id, uint8 *set, uint8 *id);
void GbaAlttp_SpriteSound(int k, uint8 cartridge_id);
// The sounds taken from the cartridge (gba_tones.c). PlayTone starts one for sprite k and
// answers false when it has no samples; MixTones adds what plays to a finished audio block.
bool GbaAlttp_PlayTone(int k, uint8 cartridge_id);
void GbaAlttp_MixTones(int16 *out, int frames, int channels);
// The music an entrance starts: the cartridge's own for this dungeon's, |engine_music| else.
uint8 GbaAlttp_EntranceMusic(int entrance, uint8 engine_music);
// This dungeon's own music, by the engine's number.
uint8 GbaAlttp_DungeonMusic(void);
// The palace byte an entrance sets (gba_entrance_palace.c): the cartridge's own for this
// dungeon's, |engine_palace| else.
uint8 GbaAlttp_EntrancePalace(int entrance, uint8 engine_palace);

// The mirror shield a shield eater kept (gba_shield_shop.c). While the file remembers it, the
// shop of the cartridge's shield shop room sells it back: StockShop fills the shelves and
// answers true, RunShopItem runs a shelf the base game has no item for and answers true.
// ShieldReturned is the pickup of a dropped shield of that level.
bool GbaAlttp_StockShop(int k);
bool GbaAlttp_RunShopItem(int k);
void GbaAlttp_ShieldReturned(uint8 level);

// Dialogue the base game has no entry for is served from the second cartridge's own text. A
// request the base set answers, and every request without the extra dungeon, is left alone.
void GbaAlttp_ServeDialogueText(MemBlk *text);

// The extra dungeon's gatekeeper takes over the story seller's two routines inside that
// dungeon. Each returns false, having done nothing, everywhere else.
bool GbaAlttp_GatekeeperPrep(int k);
bool GbaAlttp_GatekeeperMain(int k);

// The riddle quest: a sprite the quest's riddle names is caught with the net and offered for
// the basket. True when the sprite's own routine must not run this frame. Does nothing
// without the extra dungeon.
bool GbaAlttp_RiddleCatch(int k);

// Magic Powder reached sprite k. True when it is one of the quest's carvings, whose look
// changes instead of the powder's usual effect. False without the extra dungeon.
bool GbaAlttp_CarvingPowdered(int k);

// The sword technique the riddle quest teaches. Each does nothing, and the two that answer
// return false, without the extra dungeon or on a file that has not learned it.
// The sword held: charges on past the spin attack's count.
void GbaAlttp_HurricaneCharge(void);
// A charged sword let go: notes whether the charge went past the second chime.
void GbaAlttp_HurricaneRelease(void);
// The spin broken off by a hit.
void GbaAlttp_HurricaneStop(void);
// One frame of the spin. True when it moved Link itself, so the spin's own standing frame
// must not run.
bool GbaAlttp_HurricaneMove(void);
// The spin's last step. True when one more turn was bought, so the spin must not end.
bool GbaAlttp_HurricaneAgain(void);

// Shows the extra dungeon's name when the entry spotlight has opened on one of its rooms.
void GbaAlttp_ShowNameCard(void);

// The cartridge's own ending after the last boss of the extra dungeon (gba_ending.c).
// PlaysAfterWin is the one place that decides what the win leads to: the ending in a normal
// file, nothing more in a randomizer file. Run is the credits module's hook; false leaves the
// frame to the engine.
bool GbaAlttp_Ending_PlaysAfterWin(void);
void GbaAlttp_Ending_Start(void);
bool GbaAlttp_Ending_Run(void);
// The cartridge's staff roll after that ending (gba_staff_roll.c): the uploads of the next line,
// written at |dst|, or NULL for the engine's own list; and whether the credits keep the US letters,
// which the cartridge's text names, under another language's screens.
uint16 *GbaAlttp_StaffRollLine(uint16 *dst);
bool GbaAlttp_CreditsUseUsFont(void);

#endif
