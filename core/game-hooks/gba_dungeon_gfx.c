/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"
#include "enemies/boss_arenas.h"

#include <string.h>

#include "src/variables.h"
#include "src/load_gfx.h"
#include "src/sprite.h"
#include "src/assets.h"
#include "src/dungeon.h"

/**
 * This dungeon's collision bank.
 *
 * It cannot live in the base blob: that blob must be byte-identical whether or not the second
 * cartridge is present, and these 128 bytes come from the cartridge. And it cannot borrow a
 * base-game bank either, because the closest one agrees on only 81 of its 128 entries. So the bank
 * ships in the supplement and is handed to the engine here, at the point the engine would
 * otherwise read the base table.
 */
bool GbaAlttp_ApplyDungeonTileAttr(void) {
  if (!GbaAlttp_IsPalaceActive())
    return false;
  MemBlk bank = GbaAlttpAsset(kGbaAssetTileAttributes);
  /* A room on another tile set than the shared one reads its own bank, as the cartridge does. */
  int room = GbaAlttpFindRoom(dungeon_room_index);
  MemBlk own = room < 0 ? (MemBlk){0, 0}
                        : FindIndexInMemblk(GbaAlttpAsset(kGbaAssetRoomTileAttributes), (size_t)room);
  if (own.size == 0x80)
    bank = own;
  if (bank.size != 0x80)
    return false;
  memcpy(&attributes_for_tile[0x140], bank.ptr, 0x80);
  /* Per-tile corrections outside the aux region: ids the port re-drew whose vanilla
     attributes no longer describe the art (walkable gaps in what is now a wall). */
  MemBlk fixes = GbaAlttpAsset(kGbaAssetTileAttrOverrides);
  for (size_t at = 0; at + 3 <= fixes.size; at += 3) {
    uint16 tile = (uint16)(fixes.ptr[at] | (fixes.ptr[at + 1] << 8));
    if (tile < 0x200)
      attributes_for_tile[tile] = fixes.ptr[at + 2];
  }
  return true;
}

/**
 * Keep this dungeon's aux tiles through an in-dungeon transition.
 *
 * A door or staircase transition does not rerun the full tileset load: the engine
 * re-decompresses only the four aux sheets into a staging buffer and lets the NMI upload
 * them over VRAM 0x2c00-0x3bff - straight through the middle of the block this dungeon
 * uploads whole. Patching the staging buffer instead of VRAM lets the engine's own upload
 * machinery carry the right pixels, in its own order, on its own frames.
 *
 * The dungeon's sheet block mirrors VRAM words 0x2000-0x3fff, so the aux region sits at
 * byte offset (0x2c00 - 0x2000) * 2 within it.
 */
void GbaAlttp_PatchTransAuxStaging(void) {
  enum { kStaging = 0x10000,
         kAuxByteOffset = (0x2c00 - 0x2000) * 2,
         kAuxBytes = 4 * 0x800,
         kAuxFirstTile = kAuxByteOffset / 32,
         kAuxTiles = kAuxBytes / 32 };
  if (!GbaAlttp_IsPalaceActive())
    return;
  if (g_gba_alttp_asset_sizes[kGbaAssetBgGfxSnes4bpp] != 512 * 32)
    return;
  memcpy(&g_ram[kStaging], g_gba_alttp_asset_ptrs[kGbaAssetBgGfxSnes4bpp] + kAuxByteOffset, kAuxBytes);
  GbaAlttpPatchRoomTiles(&g_ram[kStaging], kAuxFirstTile, kAuxTiles);
}

/**
 * Install this dungeon's animated background tiles.
 *
 * The engine keeps three frames of one background tile window in memory and uploads the
 * current one every frame, which is how the base game's water moves. This dungeon's rooms
 * reference tiles inside that window, so without its own frames there the base game's
 * animation overwrites them - the art is in the shipped sheet, uploaded correctly,
 * and then replaced a frame later. Writing the frames into the same buffers hands the whole
 * mechanism, cycling included, back to the engine. The room with the conveyor belts has a set
 * of its own, the second one of the asset.
 */
void GbaAlttp_ApplyAnimatedTiles(void) {
  enum { kFrameBase = 0xa680,
         kFrameBytes = 0x400,
         kFrames = 3,
         kSets = 2,
         kConveyorRoom = 0x79 };
  if (!GbaAlttp_IsPalaceActive() || GbaAlttp_AnimatedTilesWait())
    return;
  MemBlk frames = GbaAlttpAsset(kGbaAssetAnimatedTiles);
  if (frames.size != kSets * kFrames * kFrameBytes)
    return;
  const uint8 *set = frames.ptr + ((uint8)dungeon_room_index == kConveyorRoom ? kFrames * kFrameBytes : 0);
  for (int frame = 0; frame < kFrames; frame++)
    memcpy(&g_ram[kFrameBase + frame * kFrameBytes], set + frame * kFrameBytes, kFrameBytes);
}

enum { kBgPaletteBytes = 6 * 16 * sizeof(uint16),
       kSpriteSets = 3,
       kSpriteSetWords = 7 };

/* The three sprite palette sets of the room's header palette, as the cartridge's palette table
   lists them. Its set numbers are the base game's, so the engine's own loaders read them; the
   engine has no entry for this dungeon's header palettes and would pick sets of another place. */
static void LoadSpritePaletteSets(const uint8 *sets) {
  size_t first_sets = kPalette_SpriteAux3_SIZE / (kSpriteSetWords * sizeof(uint16));
  size_t other_sets = kPalette_SpriteAux1_SIZE / (kSpriteSetWords * sizeof(uint16));
  if (sets[0] >= first_sets || sets[1] >= other_sets || sets[2] >= other_sets)
    return;
  palette_sp0l = sets[0];
  palette_sp5l = sets[1];
  palette_sp6l = sets[2];
  Palette_Load_Sp0L();
  Palette_Load_Sp5L();
  Palette_Load_Sp6L();
}

void GbaAlttp_ApplyDungeonPalette(void) {
  // Indoors-gated: this runs at the tail of the shared palette load, which also feeds the
  // overworld, and the room id still reads as ours after leaving, so a room-only test would
  // repaint the overworld in this dungeon's colours.
  if (!GbaAlttp_IsPalaceActive())
    return;
  // One record per room, so nothing has to match on the header's palette byte. That byte now
  // names an appended entry in the engine's own palette-set table instead.
  int index = GbaAlttpFindRoom(dungeon_room_index);
  if (index < 0)
    return;
  bool faded_out = GbaAlttp_PictureIsFadedOut();
  MemBlk palette = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetBgPalettes), index);
  if (palette.size < kBgPaletteBytes)
    return;
  bool guest = GameHook_GuestIsHere();
  if (!guest && palette.size >= kBgPaletteBytes + kSpriteSets)
    LoadSpritePaletteSets(palette.ptr + kBgPaletteBytes);
  memcpy(main_palette_buffer + 32, palette.ptr, kBgPaletteBytes);
  memcpy(aux_palette_buffer + 32, palette.ptr, kBgPaletteBytes);
  if (guest)
    BossArena_SpriteColours();
  else
    GbaAlttp_ApplyRoomSpriteRows(palette.ptr);
  /* The fixtures' sprite rows, captured from the cartridge alongside the background rows. */
  MemBlk objs = GbaAlttp_RoomHasFixtures() ? GbaAlttpAsset(kGbaAssetObjPalettes)
                                           : (MemBlk){0, 0};
  for (size_t at = 0; at + 33 <= objs.size; at += 33) {
    int row = 8 + (objs.ptr[at] & 7);
    memcpy(main_palette_buffer + row * 16, objs.ptr + at + 1, 32);
    memcpy(aux_palette_buffer + row * 16, objs.ptr + at + 1, 32);
  }
  /* Rooms of this dungeon can differ in palette; the engine never pushes the buffers to the
     palette memory on a same-dungeon transition because base rooms never change sets. */
  GbaAlttp_KeepPictureFadedOut(faded_out);
  flag_update_cgram_in_nmi = 1;
}

/**
 * Choose this room's enemy sheets.
 *
 * Sprite graphics are picked by the room header's enemy blockset, which the engine turns into
 * an index into its own table of sheet quartets. This dungeon's blockset ids mean nothing in
 * that table, so the engine picks a base-game quartet and the right enemies appear wearing the
 * wrong art.
 *
 * What the cartridge contributes is the quartet, not the pixels: measured, 19 of the 21 sheets
 * it references are byte-identical to a base game sheet, and the extraction already translates
 * its ids into the engine's. So this only replaces the four subset numbers and lets the engine
 * load them the way it loads everyone else's. That matters, because enemies draw from tile
 * numbers baked into the sprite code that assume the base game's sheet in each slot.
 */
void GbaAlttp_SelectDungeonSpriteSheets(uint8 *slot0, uint8 *slot1, uint8 *slot2, uint8 *slot3) {
  enum { kSlots = 4,
         kUnchanged = 0xff };
  if (!GbaAlttp_IsPalaceActive() || GameHook_GuestIsHere())
    return;
  const uint8 *header = GbaAlttp_GetRoomHeader(dungeon_room_index);
  if (!header)
    return;

  MemBlk blocksets = GbaAlttpAsset(kGbaAssetEnemyBlocksets);
  int tileset = -1;
  for (uint32 i = 0; i < blocksets.size; i++) {
    if (blocksets.ptr[i] == header[3]) {
      tileset = (int)i;
      break;
    }
  }
  if (tileset < 0)
    return;

  MemBlk wanted = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetSpriteTilesets), (size_t)tileset);
  if (wanted.size < kSlots)
    return;
  uint8 *slots[kSlots] = {slot0, slot1, slot2, slot3};
  for (int i = 0; i < kSlots; i++) {
    if (wanted.ptr[i] != kUnchanged)
      *slots[i] = wanted.ptr[i];
  }
}
