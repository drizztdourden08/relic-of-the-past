/* @layer core-game-hooks @kind native */
#include "gba_alttp_internal.h"

#include <string.h>

#include "src/variables.h"

enum { kTileBytes = 32,
       kSheetTiles = 512,
       kPatchHead = 4,
       kBgTileWords = 0x2000 };

typedef struct TileBlock {
  uint8 *bytes;
  int first;
  int count;
} TileBlock;

/**
 * Upload this dungeon's background sheet.
 *
 * The shapes are the base game's own: five of the eight 64-tile sheets are byte-identical in
 * planes 0-2, and 453 of 512 tiles overall. What differs is the fourth plane. The base game
 * stores background art as 3bpp and synthesises plane 3 on load, either as zero or as the OR
 * of the other three, chosen per VRAM slot; this port stores real 4bpp and re-encoded three
 * of those sheets to carry their colour in the palette instead. So the engine's own expansion
 * would put the right shapes on screen in the wrong colours, and the sheet has to arrive
 * whole. The room records still name the native theme indices, which is what everything the
 * engine DERIVES from a blockset reads: the collision bank and the animated-tile set.
 */
void GbaAlttp_ApplyDungeonGraphics(void) {
  if (!GbaAlttp_IsPalaceActive())
    return;
  if (g_gba_alttp_asset_sizes[kGbaAssetBgGfxSnes4bpp] != kSheetTiles * kTileBytes)
    return;
  memcpy(&g_zenv.vram[kBgTileWords], g_gba_alttp_asset_ptrs[kGbaAssetBgGfxSnes4bpp], kSheetTiles * kTileBytes);
  GbaAlttpPatchRoomTiles((uint8 *)&g_zenv.vram[kBgTileWords], 0, kSheetTiles);
}

static void CopyTileRange(TileBlock block, const uint8 *src, int first, int count) {
  int from = first > block.first ? first : block.first;
  int to = first + count < block.first + block.count ? first + count : block.first + block.count;
  if (from < to)
    memcpy(block.bytes + (from - block.first) * kTileBytes, src + (from - first) * kTileBytes,
           (size_t)(to - from) * kTileBytes);
}

/* One record of a room's tile list: first tile, tile count, then the tiles. */
static bool NextPatch(MemBlk patches, size_t *at, int *first, int *count, const uint8 **tiles) {
  if (*at + kPatchHead > patches.size)
    return false;
  *first = patches.ptr[*at] | patches.ptr[*at + 1] << 8;
  *count = patches.ptr[*at + 2] | patches.ptr[*at + 3] << 8;
  *tiles = patches.ptr + *at + kPatchHead;
  *at += kPatchHead + (size_t)*count * kTileBytes;
  return *at <= patches.size;
}

static MemBlk RoomPatches(int index) {
  if (index < 0)
    return (MemBlk){0, 0};
  return FindIndexInMemblk(GbaAlttpAsset(kGbaAssetRoomBgGfxPatches), (size_t)index);
}

/**
 * A room whose cartridge tile set differs from the shared one.
 *
 * The cartridge picks four of a room's eight background sheets from the room header, and one
 * room of this dungeon names another set than the rest. The shared block holds the common
 * set; such a room ships only the tiles that differ, and they go over the shared ones
 * wherever the engine is about to upload them.
 */
void GbaAlttpPatchRoomTiles(uint8 *block, int block_first, int block_count) {
  MemBlk patches = RoomPatches(GbaAlttpFindRoom(dungeon_room_index));
  TileBlock target = {block, block_first, block_count};
  size_t at = 0;
  int first, count;
  const uint8 *tiles;
  while (NextPatch(patches, &at, &first, &count, &tiles))
    CopyTileRange(target, tiles, first, count);
}

const uint8 *GbaAlttpRoomTile(int tile) {
  MemBlk patches = RoomPatches(GbaAlttpFindRoom(dungeon_room_index));
  size_t at = 0;
  int first, count;
  const uint8 *tiles;
  while (NextPatch(patches, &at, &first, &count, &tiles)) {
    if (tile >= first && tile < first + count)
      return tiles + (tile - first) * kTileBytes;
  }
  return g_gba_alttp_asset_ptrs[kGbaAssetBgGfxSnes4bpp] + tile * kTileBytes;
}

/**
 * A door between two rooms scrolls from one to the other without loading tiles, because no
 * two rooms of the base game that share a door differ in tile set. Here they can, so the
 * tiles any room replaces go back to the shared ones and the new room's own go over them
 * when its map is installed. The room this dungeon does that for is entered from a room
 * that draws none of the replaced tiles, so the scroll shows both rooms right.
 */
void GbaAlttpSyncRoomTiles(void) {
  if (g_gba_alttp_asset_sizes[kGbaAssetBgGfxSnes4bpp] != kSheetTiles * kTileBytes)
    return;
  TileBlock uploaded = {(uint8 *)&g_zenv.vram[kBgTileWords], 0, kSheetTiles};
  size_t rooms = g_gba_alttp_asset_sizes[kGbaAssetRoomIds] / sizeof(uint16);
  for (size_t room = 0; room < rooms; room++) {
    MemBlk patches = RoomPatches((int)room);
    size_t at = 0;
    int first, count;
    const uint8 *tiles;
    while (NextPatch(patches, &at, &first, &count, &tiles)) {
      if (first + count <= kSheetTiles)
        CopyTileRange(uploaded, g_gba_alttp_asset_ptrs[kGbaAssetBgGfxSnes4bpp] + first * kTileBytes, first, count);
    }
  }
  GbaAlttpPatchRoomTiles(uploaded.bytes, 0, kSheetTiles);
}
