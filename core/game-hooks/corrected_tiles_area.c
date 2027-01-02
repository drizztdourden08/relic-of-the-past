/* @layer core-game-hooks @kind native */
// The corrected tiles of a whole area for the host, which draws light, ground and seasons from the area's tiles
// (corrected_tiles.h). The host still knows every tile by the game's own word and picture.
#include "game_hooks_internal.h"
#include "corrected_tiles.h"
#include "light_scene.h"
#include "light_scene_tiles.h"
#include "seam_pieces.h"

enum { kRecord_Count,
       kRecord_Places,
       kRecord_Drawn,
       kRecord_Bare };
enum { kNone = 0xffff,
       kColorMask = 15,
       kPaletteMask = 7,
       kPaletteShift = 10 };

static uint16 s_tiles[kLightTiles_Side * kLightTiles_Side];
static CorrectedArea s_area;

static void ReadRow(int row, const uint16 *pictures, uint8 *all) {
  uint8 *out = all + row * kCorrected_Pixels;
  const int palette = (CorrectedTiles_Word(row) >> kPaletteShift & kPaletteMask) << 4;
  CorrectedTiles_Compose(row, pictures, out);
  for (int i = 0; i < kCorrected_Pixels; i++)
    if ((out[i] & kColorMask) != 0) out[i] |= palette;
}

static int RowAt(const uint16 *tile, int x, int y, int side) {
  if (!CorrectedTiles_MayBeWrong(*tile)) return -1;
  const TilesAround around = {
    .above = y > 0 ? tile[-kLightTiles_Side] : kNone,
    .below = y < side - 1 ? tile[kLightTiles_Side] : kNone,
    .left = x > 0 ? tile[-1] : kNone,
    .right = x < side - 1 ? tile[1] : kNone,
  };
  return CorrectedTiles_Find(*tile, &around);
}

static bool s_is_read[kCorrected_AllRows];
static int s_count;

static void AddPlace(CorrectedArea *area, int place, int row, const uint16 *pictures, const uint16 *bare) {
  if (s_count == kCorrected_MaxPlaces) return;
  area->places[s_count * 2] = (uint16)place;
  area->places[s_count * 2 + 1] = (uint16)row;
  s_count++;
  if (s_is_read[row]) return;
  s_is_read[row] = true;
  ReadRow(row, pictures, area->drawn);
  ReadRow(row, bare != NULL ? bare : pictures, area->bare);
}

// The host reads the places in order, so a row of the table wins over a tile laid together for the border.
int CorrectedArea_Read(CorrectedArea *area, uint16 *tiles, const uint16 *pictures, const uint16 *bare) {
  if (!CorrectedTiles_On() && !SeamPieces_On()) return 0;
  const int side = BYTE(overworld_area_is_big) ? kLightTiles_Side : kLightTiles_Side / 2;
  const SeamCell *cells;
  const int seams = SeamPieces_Find(BYTE(overworld_area_index), tiles, kLightTiles_Side, kLightTiles_Side, &cells);
  memset(s_is_read, 0, sizeof(s_is_read));
  s_count = 0;
  for (int i = 0; i < seams; i++) {
    tiles[cells[i].cell] = cells[i].word;
    const int place = cells[i].cell / kLightTiles_Side * side + cells[i].cell % kLightTiles_Side;
    if (cells[i].laid >= 0) AddPlace(area, place, kCorrected_Rows + cells[i].laid, pictures, bare);
  }
  for (int i = 0; CorrectedTiles_On() && i < side * side; i++) {
    const int row = RowAt(&tiles[i / side * kLightTiles_Side + i % side], i % side, i / side, side);
    if (row >= 0) AddPlace(area, i, row, pictures, bare);
  }
  area->record[kRecord_Count] = s_count;
  area->record[kRecord_Places] = (int32)(uintptr_t)area->places;
  area->record[kRecord_Drawn] = (int32)(uintptr_t)area->drawn;
  area->record[kRecord_Bare] = (int32)(uintptr_t)area->bare;
  return (int)(uintptr_t)area->record;
}

// For the area WasmLightSceneTiles tells of: how many places, the places (cell of the area, row), and the pictures
// of the rows with and without painted shade. 0 while nothing is recorded, indoors, and with the option off.
EMSCRIPTEN_KEEPALIVE
int WasmLightTilesCorrected(void) {
  if (!(g_light_scene_flags & kLightScene_Record) || (!CorrectedTiles_On() && !SeamPieces_On())) return 0;
  const Ppu *ppu = g_zenv.ppu;
  LightTiles_Write(s_tiles);
  const uint16 *bare = (const uint16 *)(uintptr_t)WasmLightTilesWithoutShadows();
  return CorrectedArea_Read(&s_area, s_tiles, &ppu->vram[ppu->bgLayer[1].tileAdr], bare);
}
