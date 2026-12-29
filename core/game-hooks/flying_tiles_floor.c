/* @layer core-game-hooks @kind native */
// The floor of a flying tile room (flying_tiles.h): read as attributes, changed one small tile at a time.
//
// The vendored tile leaves a hollow of four small tiles behind (Dungeon_PrepSpriteInducedDma, entry 6).
// A design is drawn with single quarters of that hollow, written to the same three places: the tilemap
// in WRAM, its attribute table and the upload list of the frame.
//
// Every quarter has an edge on two sides, so a wide drawing made of them falls apart into squares. Its
// inside uses a small tile of its own: the hollow's texture without the edge, in character 0x1ea. That
// one is blank in the sheets of every dungeon, and no room object, door or animation names it.
#include "game_hooks_internal.h"
#include "flying_tiles.h"

enum {
  kHollowObject = 0x198,
  kTilesPerRow = 64,
  kPlainFloor = 0,
  kOneWord = 0x100,
  kUploadEnd = 0xffff,
  kUploadBytes = 6,
  kInsideLook = 4,
  kInsideChar = 0x1ea,
  kCharBits = 0x3ff,
  kPaletteBits = 0x1c00,
  kBgCharBase = 0x2000,
  kWordsPerChar = 16,
  kDungeonModule = 7,
  kInsideMask = 0x1f,
  kRoomTiles = 4096,
};

static int PosOf(int k, int x, int y) {
  return ((overlord_y_hi[k] & 1) * 32 + y) * kTilesPerRow + (overlord_x_hi[k] & 1) * 32 + x;
}

static const uint16 *Hollow(void) { return SrcPtr(kHollowObject); }

static uint16 InsideWord(void) { return (Hollow()[0] & kPaletteBits) | kInsideChar; }

bool FlyingTiles_IsFloor(int k, int x, int y) {
  return dung_bg2_attr_table[PosOf(k, x, y)] == kPlainFloor;
}

void FlyingTiles_Press(int k, int x, int y, int look) {
  int pos = PosOf(k, x, y);
  uint16 word = look >= kInsideLook ? InsideWord() : Hollow()[look];
  dung_bg2[pos] = word;
  dung_bg2_attr_table[pos] = attributes_for_tile[Hollow()[3] & 0x3ff];
  uint16 *dst = &vram_upload_data[vram_upload_offset >> 1];
  dst[0] = Dungeon_MapVramAddr(pos);
  dst[1] = kOneWord;
  dst[2] = word;
  dst[3] = kUploadEnd;
  vram_upload_offset += kUploadBytes;
  nmi_load_bg_from_vram = 1;
}

bool FlyingTiles_IsPressed(int k, int x, int y) {
  uint16 word = dung_bg2[PosOf(k, x, y)];
  if (word == InsideWord())
    return true;
  for (int i = 0; i < 4; i++)
    if (word == Hollow()[i])
      return true;
  return false;
}

static bool RoomShowsInside(void) {
  uint16 word = InsideWord();
  for (int i = 0; i < kRoomTiles; i++)
    if (dung_bg2[i] == word)
      return true;
  return false;
}

// The first quarter of the hollow with its edge, the top three rows and the left three columns, painted
// over in the plain color of the texture (3: the two low bit planes set).
static void PaintInside(uint16 *inside) {
  const uint16 *hollow = &g_zenv.vram[kBgCharBase + (Hollow()[0] & kCharBits) * kWordsPerChar];
  for (int plane = 0; plane < 2; plane++) {
    for (int row = 0; row < 8; row++) {
      uint8 keep = row < 3 ? 0 : kInsideMask, plain = plane == 0 ? (uint8)~keep : 0;
      uint16 word = hollow[plane * 8 + row];
      uint8 low = (word & 0xff & keep) | plain, high = (word >> 8 & keep) | plain;
      inside[plane * 8 + row] = low | high << 8;
    }
  }
}

void FlyingTiles_FrameEnd(void) {
  if (!(enhanced_features2 & kFlyingTiles_Gate) || !player_is_indoors || main_module_index != kDungeonModule)
    return;
  uint16 *inside = &g_zenv.vram[kBgCharBase + kInsideChar * kWordsPerChar];
  uint16 painted = 0;
  for (int i = 0; i < kWordsPerChar; i++)
    painted |= inside[i];
  if (painted == 0 && RoomShowsInside())
    PaintInside(inside);
}
