/* @layer core-game-hooks @kind native */
#include "gba_dark_link_internal.h"

#include <stdlib.h>
#include <string.h>

#include "src/misc.h"

/**
 * The picture of one of the four swords: the cartridge's routine at 0x081252B4.
 *
 * The cartridge draws a sword as two pieces of its own sprite sheet (0x0823482C, loaded at its
 * sprite tile 0x200): a sixteen pixel square at tile 0x240, and an eight by sixteen piece at
 * tile 0x244, eight pixels right and sixteen down. Sword n is drawn in sprite colour row 9 + n.
 * Under it lies a shadow, two pixels right and 0x20 down from its place on the ground, drawn
 * by the cartridge's copy of the engine's shadow routine (0x0811B82C, tables 0x0817F7F8): the
 * flat one of two halves, the small one once the sword is 0x20 pixels up, none from 0x40 up.
 *
 * The six tiles are written to the second sprite page, behind the tiles the boss's own picture
 * takes, and the pieces go into the boss's place in the sprite list: it is hidden while the
 * swords fly.
 */
enum {
  kPiecesPerSword = 5,
  kSwordTiles = 6,
  kTileBytes = 32,
  kHiltTile = 0x20,
  kBladeTile = 0x22,
  kTileRow = 0x10,
  kSwordFlags = 0x31,
  kBigPiece = 0x02,
  kBladeRight = 8,
  kBladeDown = 16,
  kHalfBlade = 8,
  kShadowTile = 0x28,
  kSmallShadowTile = 0x38,
  kShadowFlags = 0x28,
  kMirrored = 0x40,
  kShadowHalf = 8,
  kShadowRight = 2,
  kShadowDown = 0x20,
  kSmallShadowRight = 4,
  kSmallShadowHeight = 0x20,
  kNoShadowHeight = 0x40,
};

// Where each tile of the record goes, as a word address of the sprite tile memory: the square's
// four, then the blade's two.
static const uint16 kTilePlaces[kSwordTiles] = { 0x5200, 0x5210, 0x5300, 0x5310, 0x5220, 0x5320 };

void GbaDarkLink_LoadSwordTiles(void) {
  const uint8 *tiles = GbaDarkLink_Tables() + kDlTab_SwordTiles;
  for (int i = 0; i < kSwordTiles; i++)
    memcpy(&g_zenv.vram[kTilePlaces[i]], tiles + i * kTileBytes, kTileBytes);
}

static void DrawShadow(OamEnt *oam, uint16 x, uint16 y, int height) {
  if (height >= kNoShadowHeight)
    return;
  if (height >= kSmallShadowHeight) {
    SetOamHelper0(oam, x + kSmallShadowRight, y, kSmallShadowTile, kShadowFlags, 0);
    return;
  }
  SetOamHelper0(oam, x, y, kShadowTile, kShadowFlags, 0);
  SetOamHelper0(oam + 1, x + kShadowHalf, y, kShadowTile, kShadowFlags | kMirrored, 0);
}

void GbaDarkLink_DrawSword(int k, int sword, DlPoint at, int z) {
  (void)k;
  OamEnt *oam = GetOamCurPtr() + sword * kPiecesPerSword;
  uint16 x = at.x - BG2HOFS_copy2, ground = at.y - BG2VOFS_copy2, y = ground + z;
  uint8 flags = kSwordFlags | (sword + 1) << 1;
  SetOamHelper0(oam, x, y, kHiltTile, flags, kBigPiece);
  SetOamHelper0(oam + 1, x + kBladeRight, y + kBladeDown, kBladeTile, flags, 0);
  SetOamHelper0(oam + 2, x + kBladeRight, y + kBladeDown + kHalfBlade, kBladeTile + kTileRow,
                flags, 0);
  DrawShadow(oam + 3, x + kShadowRight, ground + kShadowDown, -z);
}

int GbaDarkLink_SceneFrames(int k) {
  return dl_a(k) | dl_b(k) << 8;
}

void GbaDarkLink_CountSceneFrame(int k) {
  if (++dl_a(k) == 0)
    dl_b(k)++;
}

int GbaDarkLink_LongerSide(DlPoint from, DlPoint to) {
  int dx = abs(to.x - from.x), dy = abs(to.y - from.y);
  return dx > dy ? dx : dy;
}

// The cartridge aims with its routine at 0x080BF3F0: the longer side of the way is walked at
// the given speed, the shorter one in step with it.
DlPoint GbaDarkLink_FlyPoint(DlPoint from, DlPoint to, int moved) {
  int span = GbaDarkLink_LongerSide(from, to);
  if (moved >= span)
    return to;
  DlPoint at = { from.x + (to.x - from.x) * moved / span, from.y + (to.y - from.y) * moved / span };
  return at;
}

DlPoint GbaDarkLink_PlayerPoint(void) {
  DlPoint at = { link_x_coord, link_y_coord };
  return at;
}
