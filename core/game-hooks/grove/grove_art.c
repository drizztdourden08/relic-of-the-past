/* @layer core-game-hooks @kind native */
// Two pictures of the game that no outdoor sheet holds: the pot of the indoor sheet, and a round shining
// ball. Each goes into a private tile block while it is on screen (sprite_art_slots.c).
#include "grove_internal.h"
#include "sprite_art_slots.h"
#include "src/load_gfx.h"

enum {
  kPotOwner = 0x100,    // keys of the tile blocks that no sprite slot has
  kBallOwner = 0x101,
  kPotSheet = 10,
  kPotPlace = 6,
  kBallSheet = 46,
  kBallPlace = 2,
  kSheetColumns = 16,
  kTile3bpp = 24,
  kTile4bpp = 32,
  kSheetBytes = 0x4000,
  kSide = 16,
  kInk = 5,             // the black of a picture's outline
  kBalls = 3,
};

static uint8 g_ball_sheet[kSheetBytes];
static uint8 g_ball_art[kBalls][SPRITE_ART_BYTES];
static bool g_ball_ready;

// The pixels of the 16x16 picture at |place| of a sheet.
static void Read(uint8 px[kSide][kSide], const uint8 *sheet, int place) {
  for (int y = 0; y < kSide; y++) {
    for (int x = 0; x < kSide; x++) {
      const uint8 *tile = sheet + ((y >> 3) * kSheetColumns + place + (x >> 3)) * kTile3bpp;
      int row = y & 7, bit = 7 - (x & 7);
      px[y][x] = (uint8)((tile[row * 2] >> bit & 1) | (tile[row * 2 + 1] >> bit & 1) << 1 | (tile[16 + row] >> bit & 1) << 2);
    }
  }
}

// The pixels as the four tiles of a block. |high| takes the upper eight colours of a palette.
static void Write(uint8 *art, uint8 px[kSide][kSide], bool high) {
  memset(art, 0, SPRITE_ART_BYTES);
  for (int y = 0; y < kSide; y++) {
    for (int x = 0; x < kSide; x++) {
      uint8 *tile = art + ((y >> 3) * 2 + (x >> 3)) * kTile4bpp, v = px[y][x];
      if (v != 0 && high) v |= 8;
      for (int plane = 0; plane < 4; plane++)
        tile[(plane >> 1) * 16 + (y & 7) * 2 + (plane & 1)] |= (uint8)((v >> plane & 1) << (7 - (x & 7)));
    }
  }
}

static bool OnEdge(uint8 px[kSide][kSide], int x, int y) {
  if (x == 0 || y == 0 || x == kSide - 1 || y == kSide - 1) return true;
  return !px[y][x - 1] || !px[y][x + 1] || !px[y - 1][x] || !px[y + 1][x];
}

// The ball's dark side is as black as its outline and would read as half a ball, so it gets a darker
// colour of the palette each ball is drawn in: red, blue and gold (grove_ball_draw.c).
static const uint8 kShade[kBalls] = {2, 2, 7};

static void MakeBall(void) {
  uint8 px[kSide][kSide], lit[kSide][kSide];
  Decompress(g_ball_sheet, kSprGfx(kBallSheet).ptr);
  Read(px, g_ball_sheet, kBallPlace);
  for (int ball = 0; ball < kBalls; ball++) {
    for (int y = 0; y < kSide; y++)
      for (int x = 0; x < kSide; x++)
        lit[y][x] = px[y][x] == kInk && !OnEdge(px, x, y) ? kShade[ball] : px[y][x];
    Write(g_ball_art[ball], lit, false);
  }
  g_ball_ready = true;
}

static uint8 Lend(int owner, const uint8 *art) {
  uint8 block = GameHook_ClaimSpriteArt(owner);
  if (block == SPRITE_ART_SHARED_CHAR) return 0;
  GameHook_CommitSpriteArtBytes(owner, art);
  return block;
}

// The tile of ball |color| or the pot this frame, 0 when every block is lent out.
uint8 Grove_BallTile(int color) {
  if (!g_ball_ready) MakeBall();
  return Lend(kBallOwner + color, g_ball_art[color]);
}

uint8 Grove_PotTile(void) {
  uint8 px[kSide][kSide], art[SPRITE_ART_BYTES];
  Read(px, kSprGfx(kPotSheet).ptr, kPotPlace);
  Write(art, px, true);
  return Lend(kPotOwner, art);
}
