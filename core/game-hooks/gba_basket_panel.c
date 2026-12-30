/* @layer core-game-hooks @kind native */
/**
 * The riddle quest's basket in the item menu, beside the heart pieces.
 *
 * The cartridge draws the basket with its catch in the equipment box while the quest is on
 * (routine 0x080A97F8), outdoors and in every place without a palace number, and stands the
 * heart pieces two cells further left than the base game does. The heart pieces move here only
 * while there is a basket to make room for.
 *
 * The basket has fifteen colours and the engine's menu layer has three to a tile, so it is
 * drawn with sprites behind see-through cells of the menu. They need no room of their own:
 * their colours go into the private bank an icon of another game uses (foreign_icon_bank.c),
 * and their tiles over a block the engine writes again every frame and no sprite shows in this
 * one, so both are gone the frame after the menu closes.
 */
#include "gba_alttp_internal.h"
#include "session_marks.h"

#include <string.h>

#include "snes/ppu.h"
#include "src/hud.h"
#include "src/sprite.h"
#include "src/variables.h"

enum {
  kRowWords = 32,
  kMenuRows = 32,
  kLeftColumn = 26,
  kTopRow = 26,
  kPlaceWidth = 4,
  kPlaceHeight = 3,
  kHeartColumn = 25,
  kHeartRow = 27,
  kHeartMove = 2,
  kFilled = 0x24f5,
  /* The engine's empty tile, in a colour row no other word of the menu names it with. */
  kSeeThrough = 0x347f,
  kItemMenuModule = 14,
  kItemMenuSub = 1,
  kMenuTop = 256,
  /* The first screen line shows a layer's row 1 and a sprite's row 0. */
  kLayerFirstRow = 1,
  kPieces = 4,
  kPieceSide = 16,
  kPieceTiles = 2,
  kPictureTiles = 4,
  kTileWords = 16,
  kTileBytes = 32,
  kTileRow = 16,
  kPictureBytes = 16 * kTileBytes,
  kColourWords = 16,
  kSpritePageVram = 0x4000,
  kOamSlots = 128,
  kHidden = 0xf0,
  kLarge = 2,
  kSecondPage = 1,
  kFront = 0x30,
};

/* The first tiles of the blocks of four the engine uploads every frame (NMI_DoUpdates). */
static const uint8 kBlocks[] = {0x24, 0x22, 0x20, 0x0c, 0x09, 0x07, 0x05};

static uint8 s_blocks[kPieces];
static SESSION_MARK bool s_shown;

static MemBlk BasketPicture(void) {
  MemBlk none = {NULL, 0};
  int held = GbaAlttpQuestOn() ? GbaAlttp_PalaceFileField(kGbaPalaceFieldBasket) : 0;
  if (held == 0 || g_pause_hide_mask & PAUSE_HIDE_ITEMS)
    return none;
  MemBlk picture = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetBasketPanel), held);
  return picture.size == kPictureBytes ? picture : none;
}

void GbaAlttp_DrawBasketPlace(uint16 *box) {
  if (BasketPicture().size == 0)
    return;
  for (int y = kHeartRow; y < kHeartRow + 2; y++) {
    uint16 *heart = box + y * kRowWords + kHeartColumn;
    for (int x = 0; x < 2; x++) {
      heart[x - kHeartMove] = heart[x];
      heart[x] = kFilled;
    }
  }
  for (int y = 0; y < kPlaceHeight; y++) {
    for (int x = 0; x < kPlaceWidth; x++)
      box[(kTopRow + y) * kRowWords + kLeftColumn + x] = kSeeThrough;
  }
}

/* The column of the place in the menu as it stands, which a bottle list can cover. */
static int PlaceColumn(void) {
  const uint16 *row = &uvram_screen.row[0].col[0] + kTopRow * kRowWords;
  for (int x = kLeftColumn; x <= kLeftColumn + 1; x++) {
    if (row[x] == kSeeThrough && row[x + kPlaceWidth - 1] == kSeeThrough)
      return x;
  }
  return -1;
}

static bool SlotEmpty(int slot) {
  return oam_buf[slot].y == kHidden && g_oam_y_high[slot] == kOamY_Stock;
}

static bool BlockUsed(uint8 block) {
  for (int i = 0; i < kOamSlots; i++) {
    if (SlotEmpty(i) || oam_buf[i].flags & kSecondPage)
      continue;
    int reach = bytewise_extended_oam[i] & kLarge ? 1 : 0;
    int across = (oam_buf[i].charnum & 0xf) - (block & 0xf), down = (oam_buf[i].charnum >> 4) - (block >> 4);
    if (across >= -reach && across <= 1 && down >= -reach && down <= 1)
      return true;
  }
  return false;
}

static bool FindBlocks(void) {
  int found = 0;
  for (int i = 0; i < countof(kBlocks) && found < kPieces; i++) {
    if (!BlockUsed(kBlocks[i]))
      s_blocks[found++] = kBlocks[i];
  }
  return found == kPieces;
}

/* The first slots win over the rest, so a sprite in one of them moves behind the others. */
static void EmptySlot(int slot) {
  int to = kOamSlots - 1;
  while (to >= kPieces && !SlotEmpty(to))
    to--;
  if (SlotEmpty(slot) || to < kPieces)
    return;
  oam_buf[to] = oam_buf[slot];
  bytewise_extended_oam[to] = bytewise_extended_oam[slot];
  g_oam_y_high[to] = g_oam_y_high[slot];
  g_oam_x_high[to] = g_oam_x_high[slot];
  g_oam_player[to] = g_oam_player[slot];
  g_oam_player[slot] = 0;
}

void GbaAlttp_BasketFrameEnd(void) {
  s_shown = false;
  if (main_module_index != kItemMenuModule || submodule_index != kItemMenuSub || BasketPicture().size == 0)
    return;
  int column = PlaceColumn();
  if (column < 0 || !FindBlocks())
    return;
  int top = kTopRow * 8 - kMenuTop - kLayerFirstRow - (int16)BG3VOFS_copy2;
  for (int i = 0; i < kPieces; i++) {
    EmptySlot(i);
    SetOamHelper0(&oam_buf[i], column * 8 + (i & 1) * kPieceSide, top + (i >> 1) * kPieceSide, s_blocks[i], kFront, kLarge);
  }
  s_shown = true;
}

void GbaAlttp_BasketTilesUploaded(void) {
  MemBlk picture = s_shown ? BasketPicture() : (MemBlk){NULL, 0};
  Ppu *ppu = g_zenv.ppu;
  if (picture.size == 0 || ppu == NULL)
    return;
  for (int i = 0; i < kPieces; i++) {
    const uint8 *tiles = picture.ptr + ((i >> 1) * kPieceTiles * kPictureTiles + (i & 1) * kPieceTiles) * kTileBytes;
    uint16 *block = &g_zenv.vram[kSpritePageVram + s_blocks[i] * kTileWords];
    memcpy(block, tiles, kPieceTiles * kTileBytes);
    memcpy(block + kTileRow * kTileWords, tiles + kPictureTiles * kTileBytes, kPieceTiles * kTileBytes);
  }
  if (!ppu->foreignIconPalActive)
    memset(ppu->oamIsForeignIcon, 0, sizeof(ppu->oamIsForeignIcon));
  memset(ppu->oamIsForeignIcon, 1, kPieces);
  memcpy(&ppu->cgram[kPpuForeignIconPalBase], FindIndexInMemblk(GbaAlttpAsset(kGbaAssetBasketPanel), 0).ptr, kColourWords * sizeof(uint16));
  ppu->foreignIconPalActive = true;
}
