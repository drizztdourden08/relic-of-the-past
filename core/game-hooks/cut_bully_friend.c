/* @layer core-game-hooks @kind native */
// The sad faces of the bully's friend (kCutContent_BullyFriendSad).
//
// The round creature the bully kicks around (sprite 0xB9, subtype 0) has two pictures and looks
// content in both, also while he rolls away from a kick. The Japanese cartridge holds two more
// pictures of him with a turned-down mouth, the second and third 16x16 pictures of sprite sheet 43.
// That sheet is blank in the other cartridges and no screen loads it, so the pictures are not shipped:
// they come from the host's Japanese graphics pack, read from the player's own Japanese cartridge.
//
// With the option on and the pack loaded, the friend is drawn with a sad picture while he rolls from
// a kick (sprite_E) and while he recovers from it (sprite_head_dir), one picture per walking picture.
// The picture goes into a private tile block of the sprite page (sprite_art_slots.c), lent for the
// frame and given back after it, and his one OAM entry is pointed at that block. No game value is
// written. With the option off, Vanilla Safe on, no pack, or every block lent out, the vendored draw
// stands as it is.
#include "game_hooks_internal.h"
#include "cut_content.h"
#include "sprite_art_slots.h"
#include "src/load_gfx.h"
#include "src/misc.h"
#include "src/sprite.h"

enum {
  kSprSheetKind = 0,  // the pack's sprite sheets
  kSheet = 43,
  kSheetCols = 16,
  kTile3bpp = 24,
  kTile4bpp = 32,
  kPlanePairBytes = 16,
  kFirstSadPicture = 1,
  kDecompBytes = 0x4000,
  kHiddenY = 0xf0,
  kPageBit = 1,
};

static uint8 g_sheet[kDecompBytes];
static const uint8 *g_packed;
static uint32 g_packed_size;
static bool g_whole;

// The decoded sheet, decoded again only when the pack hands over other bytes.
static const uint8 *Sheet(void) {
  uint32 size = 0;
  const uint8 *packed = JaGraphics_PackSheet(kSprSheetKind, kSheet, &size);
  if (packed == NULL) return NULL;
  if (packed != g_packed || size != g_packed_size) {
    g_packed = packed;
    g_packed_size = size;
    g_whole = Decompress(g_sheet, packed) >= 2 * kSheetCols * kTile3bpp;
  }
  return g_whole ? g_sheet : NULL;
}

// One 3bpp tile as the 4bpp tile the sprite page holds: planes 0 and 1 as they are, plane 2 with an
// empty plane 3 beside it.
static void Tile(uint8 *dst, const uint8 *src) {
  memcpy(dst, src, kPlanePairBytes);
  for (int i = 0; i < kTile3bpp - kPlanePairBytes; i++) {
    dst[kPlanePairBytes + 2 * i] = src[kPlanePairBytes + i];
    dst[kPlanePairBytes + 2 * i + 1] = 0;
  }
}

// The 16x16 picture |picture| of the sheet in a block's order: the top row's two tiles, then the
// bottom row's.
static void Picture(uint8 *art, const uint8 *sheet, int picture) {
  for (int row = 0; row < 2; row++)
    for (int col = 0; col < 2; col++)
      Tile(art + (row * 2 + col) * kTile4bpp, sheet + (row * kSheetCols + picture * 2 + col) * kTile3bpp);
}

// Right after the friend's own draw (sprite_main.c, Sprite_PinkBall): repoints the entry it wrote.
void GameHook_BullyFriendFace(int k) {
  if ((enhanced_features4 & kCutContent_BullyFriendSad) == 0) return;
  if (sprite_E[k] == 0 && sprite_head_dir[k] == 0) return;
  OamEnt *oam = GetOamCurPtr();
  if (oam->y == kHiddenY) return;
  const uint8 *sheet = Sheet();
  if (sheet == NULL) return;
  uint8 block = GameHook_ClaimSpriteArt(k);
  if (block == SPRITE_ART_SHARED_CHAR) return;
  uint8 art[SPRITE_ART_BYTES];
  Picture(art, sheet, kFirstSadPicture + (sprite_graphics[k] & 1));
  GameHook_CommitSpriteArtBytes(k, art);
  oam->charnum = block;
  oam->flags &= (uint8)~kPageBit;
}
