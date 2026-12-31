/* @layer core-game-hooks @kind native */
// The sprite pack table. The host builds it from the installed packs and the target list and pushes it
// as one block (packages/game-core/src/sprite-replace); the core checks every field again and keeps
// its own copy. A block that fails a check leaves no table, which closes the feature.
//
// Layout, little endian:
//   header, 20 bytes: 'RSPT', version u8, zero u8, targets u16, casts u16, cells u16, streamed u16, palettes u16,
//                     icons u16, zero u16
//   cast, 8 bytes:    kind u8, id u8, target u16, subtype u8 (0xff any), where u8 (0 any, 1 a room,
//                     2 an overworld area), place u16 (room or area number, 0xffff any)
//   cell, 36 bytes:   target u16, sheet u8, tile u8, then the 32 bytes of a 4bpp tile.
//                     Sorted by sheet, then tile.
//   streamed, 68 bytes: target u16, flags u16, the 32 bytes of the game's tile, the 32 bytes shown for it.
//                     Sorted by target.
//   palette, 36 bytes: target u16, row u8, flags u8, then 16 colors (the first unused).
//   icon, 172 bytes: a ReplaceIcon (sprite_replace_table.h).
#include "game_hooks_internal.h"
#include "sprite_replace.h"
#include "sprite_replace_table.h"
#include <stdlib.h>

enum {
  kTable_Magic = 0x54505352,
  kTable_Version = 3,
  kTable_HeaderBytes = 20,
  kTable_CastBytes = 8,
  kTable_CellBytes = 36,
  kTable_StreamedBytes = 68,
  kTable_TileBytes = 32,
  kTable_PaletteBytes = 36,
  kTable_IconBytes = sizeof(ReplaceIcon),
  kTable_MaxCasts = 4096,
  kTable_MaxCells = 32768,
  kTable_MaxStreamed = 8192,
  kTable_MaxPalettes = 4096,
  kTable_MaxIcons = 256,
  kTable_AnyPlace = 0xffff,
  kTable_SheetTiles = 64,
};

static uint8 *s_blob;
static const uint8 *s_casts, *s_cells, *s_streamed, *s_palettes, *s_icons;
static int s_cast_count, s_cell_count, s_streamed_count, s_palette_count, s_icon_count, s_target_count;
// One bit per cast id and kind, so the common sprite that no pack casts costs one test.
static uint8 s_cast_seen[kReplaceCast_Kinds][32];

static uint16 ReadU16(const uint8 *p) { return (uint16)(p[0] | p[1] << 8); }
static int CellKey(const uint8 *row) { return row[2] << 8 | row[3]; }

static bool CastsValid(void) {
  for (int i = 0; i < s_cast_count; i++) {
    const uint8 *row = s_casts + i * kTable_CastBytes;
    if (row[0] >= kReplaceCast_Kinds || ReadU16(row + 2) >= s_target_count || row[5] > 2) return false;
  }
  return true;
}

static bool CellsValid(void) {
  int last = -1;
  for (int i = 0; i < s_cell_count; i++) {
    const uint8 *row = s_cells + i * kTable_CellBytes;
    int key = CellKey(row);
    if (key < last || ReadU16(row) >= s_target_count) return false;
    if (row[2] != kReplaceSheet_FirstPage && row[2] != kReplaceSheet_Person && row[3] >= kTable_SheetTiles) return false;
    last = key;
  }
  return true;
}

static bool StreamedValid(void) {
  int last = 0;
  for (int i = 0; i < s_streamed_count; i++) {
    int target = ReadU16(s_streamed + i * kTable_StreamedBytes);
    if (target < last || target >= s_target_count) return false;
    last = target;
  }
  return true;
}

static bool PalettesValid(void) {
  for (int i = 0; i < s_palette_count; i++) {
    const uint8 *row = s_palettes + i * kTable_PaletteBytes;
    if (ReadU16(row) >= s_target_count || row[2] > 7) return false;
  }
  return true;
}

static bool Parse(const uint8 *blob, int size) {
  if (size < kTable_HeaderBytes || (uint32)(blob[0] | blob[1] << 8 | blob[2] << 16 | blob[3] << 24) != kTable_Magic)
    return false;
  if (blob[4] != kTable_Version) return false;
  s_target_count = ReadU16(blob + 6);
  s_cast_count = ReadU16(blob + 8);
  s_cell_count = ReadU16(blob + 10);
  s_streamed_count = ReadU16(blob + 12);
  s_palette_count = ReadU16(blob + 14);
  s_icon_count = ReadU16(blob + 16);
  if (s_target_count > kReplaceMaxTargets || s_cast_count > kTable_MaxCasts || s_cell_count > kTable_MaxCells) return false;
  if (s_streamed_count > kTable_MaxStreamed || s_palette_count > kTable_MaxPalettes || s_icon_count > kTable_MaxIcons) return false;
  int need = kTable_HeaderBytes + s_cast_count * kTable_CastBytes + s_cell_count * kTable_CellBytes + s_streamed_count * kTable_StreamedBytes + s_palette_count * kTable_PaletteBytes + s_icon_count * kTable_IconBytes;
  if (size != need || s_cast_count == 0) return false;
  s_casts = blob + kTable_HeaderBytes;
  s_cells = s_casts + s_cast_count * kTable_CastBytes;
  s_streamed = s_cells + s_cell_count * kTable_CellBytes;
  s_palettes = s_streamed + s_streamed_count * kTable_StreamedBytes;
  s_icons = s_palettes + s_palette_count * kTable_PaletteBytes;
  return CastsValid() && CellsValid() && StreamedValid() && PalettesValid();
}

static void Drop(void) {
  free(s_blob);
  s_blob = NULL;
  s_cast_count = s_cell_count = s_streamed_count = s_palette_count = s_icon_count = s_target_count = 0;
  memset(s_cast_seen, 0, sizeof(s_cast_seen));
  SpriteReplace_Reset();
}

// The host's table, or none. Returns 1 when the block was taken; a refused block clears the table.
EMSCRIPTEN_KEEPALIVE
int WasmSetSpriteReplaceTable(const uint8 *bytes, int size) {
  Drop();
  if (bytes == NULL || size <= 0) return 0;
  uint8 *copy = (uint8 *)malloc((size_t)size);
  if (copy == NULL) return 0;
  memcpy(copy, bytes, (size_t)size);
  s_blob = copy;
  if (!Parse(copy, size)) {
    Drop();
    return 0;
  }
  for (int i = 0; i < s_cast_count; i++) {
    const uint8 *row = s_casts + i * kTable_CastBytes;
    s_cast_seen[row[0]][row[1] >> 3] |= (uint8)(1 << (row[1] & 7));
  }
  return 1;
}

EMSCRIPTEN_KEEPALIVE
void WasmClearSpriteReplaceTable(void) {
  Drop();
}

bool ReplaceTable_Loaded(void) {
  return s_cast_count != 0;
}

static bool PlaceHolds(const uint8 *row) {
  int place = ReadU16(row + 6);
  if (row[5] == 0) return true;
  if ((row[5] == 1) != (player_is_indoors != 0)) return false;
  return place == kTable_AnyPlace || place == (player_is_indoors ? dungeon_room_index : overworld_screen_index);
}

int ReplaceTable_Cast(int kind, int id, int subtype, uint16 *targets, int max) {
  int count = 0;
  if (kind < 0 || kind >= kReplaceCast_Kinds || id < 0 || id > 0xff) return 0;
  if (!(s_cast_seen[kind][id >> 3] & (1 << (id & 7)))) return 0;
  for (int i = 0; i < s_cast_count && count < max; i++) {
    const uint8 *row = s_casts + i * kTable_CastBytes;
    if (row[0] != kind || row[1] != id) continue;
    if (row[4] != 0xff && row[4] != subtype) continue;
    if (!PlaceHolds(row)) continue;
    targets[count++] = ReadU16(row + 2);
  }
  return count;
}

static bool Holds(const uint16 *targets, int count, uint16 target) {
  for (int i = 0; i < count; i++)
    if (targets[i] == target) return true;
  return false;
}

const uint16 *ReplaceTable_Cell(int sheet, int tile, const uint16 *targets, int count, uint16 *target_out) {
  int key = sheet << 8 | tile, lo = 0, hi = s_cell_count;
  while (lo < hi) {
    int mid = (lo + hi) >> 1;
    if (CellKey(s_cells + mid * kTable_CellBytes) < key) lo = mid + 1;
    else hi = mid;
  }
  for (; lo < s_cell_count; lo++) {
    const uint8 *row = s_cells + lo * kTable_CellBytes;
    if (CellKey(row) != key) break;
    if (!Holds(targets, count, ReadU16(row))) continue;
    *target_out = ReadU16(row);
    return (const uint16 *)(row + 4);
  }
  return NULL;
}

static int FirstStreamedOf(int target) {
  int lo = 0, hi = s_streamed_count;
  while (lo < hi) {
    int mid = (lo + hi) >> 1;
    if (ReadU16(s_streamed + mid * kTable_StreamedBytes) < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

const uint16 *ReplaceTable_Streamed(const uint16 *shown, const uint16 *targets, int count, bool scene, uint16 *target_out) {
  for (int t = 0; t < count && s_streamed_count != 0; t++) {
    for (int i = FirstStreamedOf(targets[t]); i < s_streamed_count; i++) {
      const uint8 *row = s_streamed + i * kTable_StreamedBytes;
      if (ReadU16(row) != targets[t]) break;
      if (scene && (ReadU16(row + 2) & kReplaceStreamed_NotInScenes)) continue;
      if (memcmp(row + 4, shown, kTable_TileBytes) != 0) continue;
      *target_out = targets[t];
      return (const uint16 *)(row + 4 + kTable_TileBytes);
    }
  }
  return NULL;
}

bool ReplaceTable_HoldsTile(const uint16 *tile) {
  const uint8 *at = (const uint8 *)tile;
  return s_blob != NULL && at >= s_cells && at < s_palettes;
}

const uint16 *ReplaceTable_Palette(int target, int row, uint8 *flags_out) {
  for (int i = 0; i < s_palette_count; i++) {
    const uint8 *entry = s_palettes + i * kTable_PaletteBytes;
    if (ReadU16(entry) != target || entry[2] != row) continue;
    *flags_out = entry[3];
    return (const uint16 *)(entry + 4);
  }
  return NULL;
}

bool ReplaceTable_HasColors(int target) {
  for (int i = 0; i < s_palette_count; i++)
    if (ReadU16(s_palettes + i * kTable_PaletteBytes) == target) return true;
  return false;
}

const ReplaceIcon *ReplaceTable_Icons(int *count_out) {
  *count_out = s_icon_count;
  return (const ReplaceIcon *)s_icons;
}
