/* @layer core-game-hooks @kind native */
// Lays the corrected tiles into the tile memory for the draw of one frame and takes them out again
// (corrected_tiles.h). They stand in tiles that nothing on the two ground layers shows in this frame.
#include "game_hooks_internal.h"
#include "carried_bush.h"
#include "corrected_tiles.h"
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

static int BushRow(const TileMap *map, uint16 word, int quarter, int x, int y, int hero_x, int hero_y, int direction) {
  const int bx = x - (quarter & 1), by = y - (quarter >> 1);
  int dx = bx * 8 + 8 - hero_x, dy = by * 8 + 8 - hero_y;
  if (!map->is_world) {
    const int w = map->across * 8, h = map->down * 8;
    dx = ((dx + w / 2) & (w - 1)) - w / 2;
    dy = ((dy + h / 2) & (h - 1)) - h / 2;
  }
  const int pose = BushPose(bx, by, dx, dy, direction, frame_counter);
  if (pose == kBush_Still || !BushPoseMoves(pose, quarter)) return kNoRow;
  const int family = (word & kNumberMask) == 0x183 || (word & kNumberMask) == 0x193;
  return kCorrected_Bush + (family * kBush_Poses + pose) * kBush_Quarters + quarter;
}

static void FindPlaces(const TileMap *map, const BgLayer *layer) {
  const bool bushes = (WasmEnvironmentSpriteParts() & 16) != 0;
  const int hero_x = link_x_coord + 8 + (map->is_world ? layer->worldOffX - (BG2HOFS_copy2 & ~0x3ff) : 0);
  const int hero_y = link_y_coord + 12 + (map->is_world ? layer->worldOffY - (BG2VOFS_copy2 & ~0x3ff) : 0);
  const int direction = (main_module_index == MODULE_OVERWORLD || main_module_index == MODULE_OVERWORLD_SPECIAL_AREA) &&
                        submodule_index == 0 ? joypad1H_last & 15 : 0;
  for (int y = 0; y < map->down; y++) {
    for (int x = 0; x < map->across; x++) {
      uint16 *word = WordAt(map, x, y);
      const int quarter = bushes ? BushQuarter(*word) : -1;
      if (quarter >= 0) {
        const int row = BushRow(map, *word, quarter, x, y, hero_x, hero_y, direction);
        if (row >= 0 && s_place_count < kCorrected_MaxPlaces) s_places[s_place_count++] = (Place){word, *word, row};
        continue;
      }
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

void CorrectedTiles_Write(uint16 *tile, const uint8 *pixels) {
  memset(tile, 0, kCorrected_TileWords * sizeof(uint16));
  for (int i = 0; i < kCorrected_Pixels; i++) {
    const int y = i / kCorrected_Side, bit = 7 - i % kCorrected_Side;
    tile[y] |= (pixels[i] & 1) << bit | (pixels[i] >> 1 & 1) << (bit + 8);
    tile[y + 8] |= (pixels[i] >> 2 & 1) << bit | (pixels[i] >> 3 & 1) << (bit + 8);
  }
}

// The word that shows a row in this frame, or 0 with every tile in use: then the game's own stays.
static uint16 LayRow(uint16 *pictures, int row, uint16 before) {
  if (CorrectedTiles_IsWhole(row)) return CorrectedTiles_Word(row);
  if (s_number[row] == 0) {
    const int number = FreeTile();
    if (number == 0) return 0;
    uint8 pixels[kCorrected_Pixels];
    if (row >= kCorrected_Bush) {
      const BushArt art = BushGroundArt(pictures, before);
      BushPixels(&art, BushQuarter(before), (row - kCorrected_Bush) / kBush_Quarters % kBush_Poses, pixels);
    } else CorrectedTiles_Compose(row, pictures, pixels);
    KeptTile *kept = &s_kept[s_kept_count++];
    kept->at = &pictures[number * kCorrected_TileWords];
    memcpy(kept->words, kept->at, sizeof(kept->words));
    CorrectedTiles_Write(kept->at, pixels);
    s_is_used[number] = true;
    s_number[row] = (uint16)number;
  }
  return ((row >= kCorrected_Bush ? before : CorrectedTiles_Word(row)) & kPriorityAndPalette) | s_number[row];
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
  if (CorrectedTiles_On()) CarriedBush_Begin(ppu);
  if (CorrectedTiles_On()) FindPlaces(&map, &ppu->bgLayer[1]);
  if (s_place_count == 0) return;
  MarkAllUsed(ppu);
  memset(s_number, 0, sizeof(s_number));
  for (int i = 0; i < s_place_count; i++) {
    if (s_places[i].row == kNoRow) continue;
    const uint16 word = LayRow(&ppu->vram[ppu->bgLayer[1].tileAdr], s_places[i].row, s_places[i].before);
    if (word != 0) *s_places[i].word = word;
  }
}

void GameHook_CorrectedTilesEnd(Ppu *ppu) {
  CarriedBush_End();
  while (s_place_count > 0) {
    const Place *place = &s_places[--s_place_count];
    *place->word = place->before;
  }
  while (s_kept_count > 0) {
    const KeptTile *kept = &s_kept[--s_kept_count];
    memcpy(kept->at, kept->words, sizeof(kept->words));
  }
}
