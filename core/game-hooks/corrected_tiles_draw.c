/* @layer core-game-hooks @kind native */
// Lays the corrected tiles into the tile memory for the draw of one frame and takes them out again
// (corrected_tiles.h). They stand in tiles that nothing on the two ground layers shows in this frame.
#include "game_hooks_internal.h"
#include "corrected_tiles.h"
#include "animated_bush.h"
#include "seam_colors.h"
#include "seam_pieces.h"
#include "shown_area.h"

enum {
  kGroundTiles = 512,
  kLayers = 2,
  kMapSide = 32,
  kVramMask = 0x7fff,
  kNumberMask = 0x3ff,
  kPriorityAndPalette = 0x3c00,
  kNone = 0xffff,
  // A place whose new word needs no tile of its own.
  kNoRow = -1,
};

// The map a layer is drawn from: the game's own in the video memory, or the whole area of the wide view.
typedef struct TileMap {
  uint16 *words;
  int across, down, address;
  bool is_world;
} TileMap;

typedef struct Place {
  uint16 *word;
  uint16 before;
  int row;
} Place;

typedef struct KeptTile {
  uint16 *at;
  uint16 words[kCorrected_TileWords];
} KeptTile;

static Place s_places[kCorrected_MaxPlaces];
static int s_place_count;
static KeptTile s_kept[kCorrected_AllRows];
static int s_kept_count;
static bool s_is_used[kGroundTiles];
static uint16 s_number[kCorrected_AllRows];

static TileMap MapOf(Ppu *ppu, const BgLayer *layer) {
  if (layer->useWorld && layer->world != NULL) return (TileMap){layer->world, layer->worldW, layer->worldH, 0, true};
  return (TileMap){ppu->vram, kMapSide << layer->tilemapWider, kMapSide << layer->tilemapHigher, layer->tilemapAdr, false};
}

// The map in the video memory goes round, the whole area has an end.
static uint16 *WordAt(const TileMap *map, int x, int y) {
  if (map->is_world) return x < 0 || y < 0 || x >= map->across || y >= map->down ? NULL : &map->words[y * map->across + x];
  x &= map->across - 1;
  y &= map->down - 1;
  const int screen = x / kMapSide + y / kMapSide * (map->across / kMapSide);
  const int place = screen * kMapSide * kMapSide + y % kMapSide * kMapSide + x % kMapSide;
  return &map->words[(map->address + place) & kVramMask];
}

static uint16 Look(const TileMap *map, int x, int y) {
  const uint16 *word = WordAt(map, x, y);
  return word != NULL ? *word : kNone;
}

// The finished border of the area. Only the wide picture holds the area as a whole, and only there a border shows.
static void LayBorder(const TileMap *map) {
  if (!map->is_world || !SeamPieces_On()) return;
  const SeamCell *cells;
  const int count = SeamPieces_Find(ShownArea(), map->words, map->across, map->down, &cells);
  for (int i = 0; i < count && s_place_count < kCorrected_MaxPlaces; i++) {
    uint16 *word = WordAt(map, cells[i].cell % kSeam_Side, cells[i].cell / kSeam_Side);
    s_places[s_place_count++] = (Place){word, *word, cells[i].laid >= 0 ? kCorrected_Rows + cells[i].laid : kNoRow};
    *word = cells[i].word;
  }
}

static void FindPlaces(const TileMap *map) {
  for (int y = 0; y < map->down; y++) {
    for (int x = 0; x < map->across; x++) {
      uint16 *word = WordAt(map, x, y);
      if (!CorrectedTiles_MayBeWrong(*word)) continue;
      const TilesAround around = {Look(map, x, y - 1), Look(map, x, y + 1), Look(map, x - 1, y), Look(map, x + 1, y)};
      const int row = CorrectedTiles_Find(*word, &around);
      if (row >= 0 && s_place_count < kCorrected_MaxPlaces) s_places[s_place_count++] = (Place){word, *word, row};
    }
  }
}

static void MarkUsed(const TileMap *map) {
  for (int y = 0; y < map->down; y++) {
    for (int x = 0; x < map->across; x++) {
      const int number = *WordAt(map, x, y) & kNumberMask;
      if (number < kGroundTiles) s_is_used[number] = true;
    }
  }
}

// A tile that nothing shows, from the end of the ground's tiles, or 0.
static int FreeTile(void) {
  for (int number = kGroundTiles - 1; number > 0; number--)
    if (!s_is_used[number]) return number;
  return 0;
}

static void WriteTile(uint16 *tile, const uint8 *pixels) {
  memset(tile, 0, kCorrected_TileWords * sizeof(uint16));
  for (int i = 0; i < kCorrected_Pixels; i++) {
    const int y = i / kCorrected_Side, bit = 7 - i % kCorrected_Side;
    tile[y] |= (pixels[i] & 1) << bit | (pixels[i] >> 1 & 1) << (bit + 8);
    tile[y + 8] |= (pixels[i] >> 2 & 1) << bit | (pixels[i] >> 3 & 1) << (bit + 8);
  }
}

// The word that shows a row in this frame, or 0 with every tile in use: then the game's own stays.
static uint16 LayRow(uint16 *pictures, int row) {
  if (CorrectedTiles_IsWhole(row)) return CorrectedTiles_Word(row);
  if (s_number[row] == 0) {
    const int number = FreeTile();
    if (number == 0) return 0;
    uint8 pixels[kCorrected_Pixels];
    if (row >= kCorrected_Bush) BushPixels(row - kCorrected_Bush, frame_counter, false, pixels);
    else CorrectedTiles_Compose(row, pictures, pixels);
    KeptTile *kept = &s_kept[s_kept_count++];
    kept->at = &pictures[number * kCorrected_TileWords];
    memcpy(kept->words, kept->at, sizeof(kept->words));
    WriteTile(kept->at, pixels);
    s_is_used[number] = true;
    s_number[row] = (uint16)number;
  }
  return (CorrectedTiles_Word(row) & kPriorityAndPalette) | s_number[row];
}

// The tiles the objects are laid together from are read and not shown, so they must stay too.
static void MarkAllUsed(Ppu *ppu) {
  const uint16 ground = ppu->bgLayer[1].tileAdr;
  for (int number = 0; number < kGroundTiles; number++) s_is_used[number] = CorrectedTiles_IsSource(number);
  for (int i = 0; i < kLayers; i++) {
    const TileMap map = MapOf(ppu, &ppu->bgLayer[i]);
    if (ppu->bgLayer[i].tileAdr == ground) MarkUsed(&map);
  }
}

void GameHook_CorrectedTilesBegin(Ppu *ppu) {
  s_place_count = s_kept_count = 0;
  SeamColors_Begin(ppu);
  if ((!CorrectedTiles_On() && !SeamPieces_On()) || ppu->forcedBlank || ppu->mode == 7) return;
  const TileMap map = MapOf(ppu, &ppu->bgLayer[1]);
  LayBorder(&map);
  if (CorrectedTiles_On()) FindPlaces(&map);
  if (WasmEnvironmentSpriteParts() & 16) BushHeld_Begin(ppu);
  if (s_place_count == 0) return;
  MarkAllUsed(ppu);
  memset(s_number, 0, sizeof(s_number));
  for (int i = 0; i < s_place_count; i++) {
    if (s_places[i].row == kNoRow) continue;
    const uint16 word = LayRow(&ppu->vram[ppu->bgLayer[1].tileAdr], s_places[i].row);
    if (word != 0) *s_places[i].word = word;
  }
}

void GameHook_CorrectedTilesEnd(Ppu *ppu) {
  BushHeld_End(ppu);
  while (s_place_count > 0) {
    const Place *place = &s_places[--s_place_count];
    *place->word = place->before;
  }
  while (s_kept_count > 0) {
    const KeptTile *kept = &s_kept[--s_kept_count];
    memcpy(kept->at, kept->words, sizeof(kept->words));
  }
}
