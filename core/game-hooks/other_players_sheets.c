/* @layer core-game-hooks @kind native */
// The tiles another player wears. The game keeps one player sheet and the sword and shield of one tier, all
// this player's own; everybody else brings a sheet here, or wears the stock one, and every sword and shield
// is unpacked once into a store of its own the first time somebody carries it.
//
// A tile of the first sprite page is found by its number: the first columns of its first two rows are the
// streamed ones and are read from where the pose says they come from. All others stand in VRAM in every
// game alike (shadow, grass, water, the glint of the sword) and are read there.
#include "game_hooks_internal.h"
#include "other_players.h"
#include "zspr.h"
#include <stdlib.h>
#include "src/load_gfx.h"

enum {
  kSwordBytes = 0x300,   // two rows of twelve tiles
  kShieldBytes = 0x180,  // two rows of six
  kGearBytes = kSwordBytes + kShieldBytes,
  kSwordSheets = 2,  // the first sword's picture, and the one the other three share
  kShieldSheets = 3,
  kPackBytes = 0x600,
  kLowRowBytes = 0x200,  // from a tile of the player sheet to the one below it
};

static uint8 *s_sheets[kOtherPlayers_Max];
static ZsprSheet s_colors[kOtherPlayers_Max];
// Sword and shield follow each other as they do in WRAM: one sword tile's lower half lies among the shield's.
static uint8 s_gear[kSwordSheets][kShieldSheets][kGearBytes];
static bool s_gear_ready;

void OtherSheets_Clear(int player) {
  free(s_sheets[player]);
  s_sheets[player] = NULL;
  s_colors[player].has_palette = false;
}

bool OtherSheets_Set(int player, const uint8 *zspr, size_t len) {
  ZsprSheet sheet;
  if (!Zspr_Parse(zspr, len, &sheet)) return false;
  uint8 *tiles = (uint8 *)malloc(kZspr_SheetBytes);
  if (tiles == NULL) return false;
  memcpy(tiles, sheet.tiles, kZspr_SheetBytes);
  OtherSheets_Clear(player);
  s_sheets[player] = tiles;
  s_colors[player] = sheet;
  s_colors[player].tiles = tiles;
  return true;
}

const uint16 *OtherSheets_Outfit(int player, int outfit) {
  if (s_colors[player].has_palette && outfit < kZspr_Outfits)
    return s_colors[player].outfits + outfit * kZspr_ColorsPerOutfit;
  return kPalette_ArmorAndGloves + outfit * kZspr_ColorsPerOutfit;
}

uint16 OtherSheets_Gloves(int player, int gloves) {
  return s_colors[player].has_palette ? s_colors[player].gloves[gloves - 1] : kGlovesColor[gloves - 1];
}

// The same steps as DecompressSwordGraphics and DecompressShieldGraphics, into this store.
static void UnpackGear(void) {
  static const uint16 kSwordAt[kSwordSheets] = {0, 0x120}, kShieldAt[kShieldSheets] = {0x660, 0x6f0, 0x900};
  if (s_gear_ready) return;
  uint8 *packs = (uint8 *)calloc(2, kPackBytes * 2);  // a pack may unpack longer than the part used
  if (packs == NULL) return;
  Decomp_spr(packs + kPackBytes, 0x5f);
  Decomp_spr(packs, 0x5e);
  for (int i = 0; i < kSwordSheets * kShieldSheets; i++) {
    const uint8 *sword = packs + kSwordAt[i / kShieldSheets], *shield = packs + kShieldAt[i % kShieldSheets];
    uint8 *gear = s_gear[i / kShieldSheets][i % kShieldSheets];
    Expand3To4High(gear, sword, packs, 12);
    Expand3To4High(gear + kSwordBytes / 2, sword + 0x180, packs, 12);
    Expand3To4High(gear + kSwordBytes, shield, packs, 6);
    Expand3To4High(gear + kSwordBytes + kShieldBytes / 2, shield + 0x180, packs, 6);
  }
  free(packs);
  s_gear_ready = true;
}

static const uint8 *StreamedTile(int player, const PlayerPose *pose, int column, int low) {
  const uint8 *sheet = s_sheets[player] != NULL ? s_sheets[player] : PlayerSprite_StockTiles();
  if (column < 4) return sheet + pose->tiles[column >> 1] + (column & 1) * 0x20 + low * kLowRowBytes;
  if (column == 4) return sheet + pose->tiles[low ? 3 : 2];
  UnpackGear();
  const uint8 *gear = s_gear[pose->sword > 1][pose->shield > 1 ? pose->shield - 1 : 0];
  if (column < 7) return gear + pose->tiles[4] + (column - 5) * 0x20 + low * (kSwordBytes / 2);
  if (column < 9) return gear + kSwordBytes + pose->tiles[5] + (column - 7) * 0x20 + low * (kShieldBytes / 2);
  return g_ram + pose->tiles[low ? 7 : 6] + (column - 9) * 0x20;
}

const uint16 *OtherSheets_Tile(const Ppu *ppu, int player, const PlayerPose *pose, int chr) {
  int column = chr & 0xf;
  if (chr < 0x20 && column < 11) return (const uint16 *)StreamedTile(player, pose, column, chr >> 4);
  return &ppu->vram[(ppu->objTileAdr1 + chr * 16) & 0x7ff0];
}
