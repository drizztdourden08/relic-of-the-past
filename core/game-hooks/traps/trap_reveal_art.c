/* @layer core-game-hooks @kind native */
// The picture of each trap, made from the game's own drawings when Link holds one up: a bee twice its size
// that beats its wings, a bomb, a broken heart, the rabbit he turns into, stars, the thief of the woods, a
// drained magic jar and a bag turned upside down.
//
// Every picture is drawn on sprite row 4, whose colours are the same in both worlds and in every dungeon. A
// ramp says which of them each of the seven colours of a drawing becomes. The rabbit comes from Link's own
// sheet and finds its nearest colours by itself, so a sprite pack that redraws him shows its own rabbit.
//
// No drawing of the game is stored here, only where it lies.
#include "game_hooks_internal.h"
#include "decode_slot.h"
#include "src/assets.h"
#include "src/load_gfx.h"
#include "traps/trap_reveal.h"
#include "zspr.h"

enum { kSide = DECODE_SLOT_SIDE,
       kTile3bpp = 24,
       kTile4bpp = 32,
       kSheetCols = 16,
       kSheetBytes = 0x4000,
       kPlainSheet = 0x600,
       kFirstPackedSheet = 12,
       kMostLayers = 3,
       kColours = 16,
       kRow4 = 3 * 15,
       kRabbitTile = 810,
       kDark = 5 };

typedef struct {
  uint8 sheet, tile, wide, tall;  // the sprite sheet and the tiles of the drawing
  int8 x, y;
  uint8 zoom;   // 0 for none
  bool turned;  // upside down
} Layer;

typedef struct {
  uint8 ramp[8];
  Layer layers[kMostLayers];
} Recipe;

static const Recipe kRecipes[kTrapKinds] = {
  [kTrap_Bees] = {{0, 1, 14, 15, 14, 5, 2, 10}, {{7, 0x24, 1, 1, 0, 0, 2, false}}},
  [kTrap_Bomb] = {{0, 14, 5, 7, 6, 5, 1, 1}, {{91, 4, 2, 2, 0, 0, 1, false}}},
  [kTrap_Pain] = {{0, 5, 10, 2, 10, 5, 5, 5}, {{90, 6, 2, 2, 0, -1, 1, false}}},
  [kTrap_Bunny] = {{0}, {{0}}},
  [kTrap_Dizzy] = {{0, 14, 14, 14, 14, 14, 14, 14}, {{6, 0x11, 1, 1, 0, 0, 1, false}, {6, 0x11, 1, 1, 8, 2, 1, false}, {6, 0x11, 1, 1, 2, 8, 1, false}}},
  [kTrap_Thief] = {{0, 1, 10, 3, 4, 5, 7, 6}, {{14, 0, 2, 2, 0, 1, 1, false}}},
  [kTrap_Magic] = {{0, 1, 12, 6, 1, 5, 11, 12}, {{1, 34, 1, 2, 4, 0, 1, false}}},
  [kTrap_Bag] = {{0, 1, 4, 3, 15, 5, 15, 3}, {{90, 38, 2, 2, 0, 0, 1, true}}},
};

// The second drawing of the bee lies one row of tiles below the first.
enum { kBeeNextDrawing = kSheetCols };

static uint8 g_picture[kSide][kSide];
static uint8 g_sheet[kSheetBytes];

static void Put(int x, int y, uint8 colour) {
  if (x >= 0 && x < kSide && y >= 0 && y < kSide) g_picture[y][x] = colour;
}

static const uint8 *Sheet(int sheet) {
  MemBlk packed = kSprGfx(sheet);
  if (packed.size == kPlainSheet) return packed.ptr;
  return sheet >= kFirstPackedSheet && Decomp_spr(g_sheet, sheet) >= kPlainSheet ? g_sheet : NULL;
}

static uint8 Pixel3bpp(const uint8 *tile, int x, int y) {
  int bit = 7 - x;
  return (uint8)((tile[y * 2] >> bit & 1) | (tile[y * 2 + 1] >> bit & 1) << 1 | (tile[16 + y] >> bit & 1) << 2);
}

static uint8 Pixel4bpp(const uint8 *tile, int x, int y) {
  int bit = 7 - x;
  return (uint8)((tile[y * 2] >> bit & 1) | (tile[y * 2 + 1] >> bit & 1) << 1 | (tile[16 + y * 2] >> bit & 1) << 2 | (tile[17 + y * 2] >> bit & 1) << 3);
}

static void DrawLayer(const Layer *layer, const uint8 *ramp, int tile) {
  const uint8 *sheet = Sheet(layer->sheet);
  int high = layer->tall * 8;
  if (sheet == NULL) return;
  for (int y = 0; y < high * layer->zoom; y++) {
    int row = y / layer->zoom;
    if (layer->turned) row = high - 1 - row;
    for (int x = 0; x < layer->wide * 8 * layer->zoom; x++) {
      int col = x / layer->zoom;
      const uint8 *at = sheet + (tile + (row >> 3) * kSheetCols + (col >> 3)) * kTile3bpp;
      uint8 pixel = Pixel3bpp(at, col & 7, row & 7);
      if (pixel != 0) Put(layer->x + x, layer->y + y, ramp[pixel]);
    }
  }
}

// A crack down the heart, dark on both sides.
static void BreakHeart(void) {
  static const uint8 kCrackX[] = {7, 8, 7, 6, 7, 8, 9, 8, 7, 7};
  for (int i = 0; i < countof(kCrackX); i++) {
    int x = kCrackX[i], y = 3 + i;
    g_picture[y][x] = 0;
    if (g_picture[y][x - 1]) g_picture[y][x - 1] = kDark;
    if (g_picture[y][x + 1]) g_picture[y][x + 1] = kDark;
  }
}

static bool Touches(uint8 drawn[kSide][kSide], int x, int y) {
  for (int dy = -1; dy <= 1; dy++)
    for (int dx = -1; dx <= 1; dx++)
      if (x + dx >= 0 && x + dx < kSide && y + dy >= 0 && y + dy < kSide && drawn[y + dy][x + dx]) return true;
  return false;
}

// The stars of the game have no edge of their own.
static void EdgeStars(void) {
  uint8 drawn[kSide][kSide];
  memcpy(drawn, g_picture, sizeof(drawn));
  for (int y = 0; y < kSide; y++)
    for (int x = 0; x < kSide; x++)
      if (!drawn[y][x] && Touches(drawn, x, y)) g_picture[y][x] = kDark;
}

static int Apart(uint16 a, uint16 b) {
  int sum = 0;
  for (int shift = 0; shift < 15; shift += 5) {
    int d = (a >> shift & 31) - (b >> shift & 31);
    sum += d * d;
  }
  return sum;
}

static uint8 NearestInRow4(uint16 colour) {
  int best = 0;
  for (int i = 1; i < 15; i++)
    if (Apart(colour, kPalette_MainSpr[kRow4 + i]) < Apart(colour, kPalette_MainSpr[kRow4 + best])) best = i;
  return (uint8)(best + 1);
}

static void DrawRabbit(void) {
  const uint16 *colours = PlayerSprite_BunnyColors();
  uint8 ramp[kColours] = {0};
  for (int i = 1; i < kColours; i++) ramp[i] = NearestInRow4(colours[i - 1]);
  for (int y = 0; y < kSide; y++) {
    for (int x = 0; x < kSide; x++) {
      const uint8 *at = kLinkGraphics + (kRabbitTile + (y >> 3) * kSheetCols + (x >> 3)) * kTile4bpp;
      Put(x, y, ramp[Pixel4bpp(at, x & 7, y & 7)]);
    }
  }
}

static void Encode(uint8 *tiles) {
  memset(tiles, 0, kTrapPictureBytes);
  for (int y = 0; y < kSide; y++) {
    for (int x = 0; x < kSide; x++) {
      uint8 *tile = tiles + ((y >> 3) * 2 + (x >> 3)) * kTile4bpp, colour = g_picture[y][x];
      int row = (y & 7) * 2, bit = 7 - (x & 7);
      tile[row] |= (colour & 1) << bit;
      tile[row + 1] |= (colour >> 1 & 1) << bit;
      tile[row + 16] |= (colour >> 2 & 1) << bit;
      tile[row + 17] |= (colour >> 3 & 1) << bit;
    }
  }
}

void TrapReveal_Draw(TrapKind kind, int step, uint8 *tiles) {
  const Recipe *recipe = &kRecipes[kind];
  memset(g_picture, 0, sizeof(g_picture));
  if (kind == kTrap_Bunny) DrawRabbit();
  for (int i = 0; i < kMostLayers && recipe->layers[i].zoom != 0; i++)
    DrawLayer(&recipe->layers[i], recipe->ramp, recipe->layers[i].tile + (kind == kTrap_Bees ? step * kBeeNextDrawing : 0));
  if (kind == kTrap_Pain) BreakHeart();
  if (kind == kTrap_Dizzy) EdgeStars();
  Encode(tiles);
}
