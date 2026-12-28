/* @layer core-game-hooks @kind native */
// Quarter magic: the bat's second visit (kCutContent_QuarterMagic).
//
// The cartridge is ready for a magic meter that drains at a quarter of the cost. The cost tables have
// a third column, read when the consumption level in the save is 2, and the bat at the smithy's well
// refuses to come only once that level is 2. Nothing ever stores a 2: the bat stores 1 on every visit,
// so a second visit repeats the first and changes nothing.
//
// With the option on, a visit made while the level is already 1 stores 2, and the bat stays away
// after that. He says his own two messages again. The meter's label then reads 1/4: the two tiles
// that draw the "2" of "1/2" are repainted with a "4" while the level is 2, and put back when it is
// not. The repaint only touches tiles that hold the HUD sheet's own label, so a set with other label
// art keeps it.
//
// Off in every randomizer session, local, Archipelago or Archipelia (kFeatures3_ReceiptExport): the
// level there belongs to the seed's own half magic and capacity rules. With the option off or Vanilla
// Safe on the vendored values pass through and no tile is touched.
#include "game_hooks_internal.h"
#include "cut_content.h"

enum {
  kHalf = 1,
  kQuarter = 2,
  kBg3TileWords = 0x7000,  // word address of BG3 tile 0
  kTileWords = 8,
  kTileBytes = 16,
  kLabelMiddleTile = 0x051,
  kLabelRightTile = 0x0fa,
};

// The label's two tiles as the HUD sheet has them, and with the "2" redrawn as a "4". The digit is
// three pixels wide: the last column of the middle tile and the first two of the right tile.
static const uint8 kMiddleHalf[kTileBytes] = {0x82, 0x82, 0x45, 0xc7, 0x4a, 0xcf, 0x77, 0xff,
                                              0x6e, 0xff, 0x5e, 0xff, 0xbe, 0xff, 0xff, 0xff};
static const uint8 kMiddleQuarter[kTileBytes] = {0x82, 0x82, 0x45, 0xc7, 0x4a, 0xcf, 0x76, 0xff,
                                                 0x6e, 0xff, 0x5f, 0xff, 0xbf, 0xff, 0xff, 0xff};
static const uint8 kRightHalf[kTileBytes] = {0x00, 0x00, 0xc0, 0xc0, 0x20, 0xe0, 0xa0, 0xe0,
                                             0x20, 0xe0, 0xe3, 0xe0, 0x26, 0xe1, 0xd4, 0xf3};
static const uint8 kRightQuarter[kTileBytes] = {0x00, 0x00, 0xc0, 0xc0, 0xa0, 0xe0, 0xa0, 0xe0,
                                                0x20, 0xe0, 0xa3, 0xe0, 0xa6, 0xe1, 0xd4, 0xf3};

static bool Live(void) {
  return (enhanced_features4 & kCutContent_QuarterMagic) != 0 && (enhanced_features3 & kFeatures3_ReceiptExport) == 0;
}

static uint8 *Bg3Tile(int tile) {
  return (uint8 *)&g_zenv.vram[kBg3TileWords + tile * kTileWords];
}

// Whether the bat stays away (sprite_main.c, the bat's wait for the powder): |vendored| is the
// answer the game and the giver ledger already gave.
bool GameHook_BatVisitTaken(bool vendored) {
  if (!Live()) return vendored;
  return link_magic_consumption >= kQuarter;
}

// The consumption level the bat stores (sprite_main.c): |vendored|, or a quarter on the visit made
// while the level is already a half.
uint8 GameHook_BatMagicLevel(uint8 vendored) {
  if (!Live()) return vendored;
  return link_magic_consumption >= kHalf ? kQuarter : vendored;
}

// Frame end (GameHook_ModuleFrameEnd): keeps the label's digit in step with the level.
void CutQuarterMagic_FrameEnd(void) {
  if (g_zenv.vram == NULL) return;
  uint8 *middle = Bg3Tile(kLabelMiddleTile);
  uint8 *right = Bg3Tile(kLabelRightTile);
  bool quarter = Live() && link_magic_consumption >= kQuarter;
  const uint8 *from_middle = quarter ? kMiddleHalf : kMiddleQuarter;
  const uint8 *from_right = quarter ? kRightHalf : kRightQuarter;
  if (memcmp(middle, from_middle, kTileBytes) != 0 || memcmp(right, from_right, kTileBytes) != 0) return;
  memcpy(middle, quarter ? kMiddleQuarter : kMiddleHalf, kTileBytes);
  memcpy(right, quarter ? kRightQuarter : kRightHalf, kTileBytes);
}
