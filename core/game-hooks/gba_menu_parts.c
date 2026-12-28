/* @layer core-game-hooks @kind native */
/**
 * The item menu's panel of the Four Sword.
 *
 * Inside its dungeon the cartridge shows the four parts where the engine shows the pendants or
 * the crystals (routine 0x080A93B8, chosen by the palace byte): the same box, a title of six
 * tiles, and one sword a part in a row, all four with the same picture. A part held shows in
 * its own colour, one not held in grey.
 *
 * The picture is 4bpp on the cartridge and the engine's menu layer is 2bpp, so the extraction
 * brings the title and the sword down to four colours. Green, red, blue and grey are colours
 * the menu has already. The purple of the last sword goes into a colour row the menu does not
 * draw with, and the row gets the engine's own colours back when the menu closes.
 *
 * The tiles sit behind the block of a language set's extra menu tiles, at the end of the
 * dialogue text tiles (language_screens_hud_extra.c says why those are free here).
 */
#include "gba_alttp_internal.h"

#include <string.h>

#include "save_bytes.h"
#include "src/assets.h"
#include "src/variables.h"

enum {
  kInterfaceModule = 14,
  kItemMenu = 1,
  kMenuTilesVram = 0x7000,
  kFirstTile = 0x1e0,
  kTileWords = 8,
  kTitleTiles = 6,
  kSwordTiles = 4,
  kTileBytes = (kTitleTiles + kSwordTiles) * kTileWords * 2,
  kBoxWidth = 10,
  kBoxHeight = 9,
  kRowWords = 32,
  kSwordTop = 6,
  kParts = 4,
  kBlank = 0x24f5,
  kEdgeTop = 0x28f9,
  kEdgeSide = 0x28fc,
  kCorner = 0x28fb,
  kFlipX = 0x4000,
  kFlipY = 0x8000,
  kFront = 0x2000,
  kTitleRow = 1 << 10,
  kPurpleRow = 6,
  kHudRowColours = 4,
  kHudColours = 32,
  kOwnColours = 3,
  kNotHeldRow = 4,
};

// The menu's colour rows of the four parts, in the order of their bits.
static const uint8 kPartRows[kParts] = { 7, 1, 3, kPurpleRow };

static uint16 BoxCell(int x, int y) {
  bool side = x == 0 || x == kBoxWidth - 1;
  bool edge = y == 0 || y == kBoxHeight - 1;
  uint16 flip = (side && x ? kFlipX : 0) | (edge && y ? kFlipY : 0);
  if (side)
    return (edge ? kCorner : kEdgeSide) | flip;
  return edge ? kEdgeTop | flip : kBlank;
}

static void DrawSword(uint16 *dst, bool held, uint8 row) {
  uint16 word = kFront | (held ? row : kNotHeldRow) << 10 | (kFirstTile + kTitleTiles);
  dst[0] = word;
  dst[1] = word + 1;
  dst[kRowWords] = word + 2;
  dst[kRowWords + 1] = word + 3;
}

bool GbaAlttp_DrawSwordPanel(uint16 *box) {
  if (!GbaAlttp_IsBakedRoomActive())
    return false;
  for (int y = 0; y < kBoxHeight; y++) {
    for (int x = 0; x < kBoxWidth; x++)
      box[y * kRowWords + x] = BoxCell(x, y);
  }
  for (int i = 0; i < kTitleTiles; i++)
    box[kRowWords + 1 + i] = kFront | kTitleRow | (kFirstTile + i);
  for (int i = 0; i < kParts; i++)
    DrawSword(box + kSwordTop * kRowWords + 1 + i * 2, g_ram[SRM_FOUR_SWORD_PARTS] >> i & 1, kPartRows[i]);
  return true;
}

static void PutPurpleRow(const void *colours) {
  int at = kPurpleRow * kHudRowColours + 1;
  memcpy(main_palette_buffer + at, colours, kOwnColours * sizeof(uint16));
  memcpy(aux_palette_buffer + at, colours, kOwnColours * sizeof(uint16));
  flag_update_cgram_in_nmi = 1;
}

// The state is read from the colours themselves, so a save state made with the menu open and
// loaded elsewhere still gets the engine's row back.
void GbaAlttp_MenuPartsFrameEnd(void) {
  if (!GbaAlttp_IsAvailable() || g_zenv.vram == NULL)
    return;
  const uint8 *record = GbaAlttpAsset(kGbaAssetMenuParts).ptr;
  int at = kPurpleRow * kHudRowColours + 1;
  bool shown = memcmp(main_palette_buffer + at, record + kTileBytes, kOwnColours * sizeof(uint16)) == 0;
  bool open = main_module_index == kInterfaceModule && submodule_index == kItemMenu && GbaAlttp_IsBakedRoomActive();
  if (!open) {
    if (shown)
      PutPurpleRow(kHudPalData + hud_palette * kHudColours + at);
    return;
  }
  if (!shown)
    PutPurpleRow(record + kTileBytes);
  uint16 *tiles = &g_zenv.vram[kMenuTilesVram + kFirstTile * kTileWords];
  if (memcmp(tiles, record, kTileBytes) != 0)
    memcpy(tiles, record, kTileBytes);
}
