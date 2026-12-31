/* @layer core-game-hooks @kind native */
/**
 * The big bomb pulses while it follows Link and while it lies.
 *
 * The handheld lets its sprite unit scale the picture around its middle (ROM 0x08115ad0): between 7/8 and
 * 11/8 of its size, one round in 256 frames. The bomb that lies grows to twice its size in its last
 * second. The PPU here cannot scale, so the picture is read out of VRAM, scaled, and shown through four
 * entries of sixteen by sixteen dots with cells of their own.
 */
#include "look_parts.h"
#include "handheld.h"

#include "src/sprite.h"
#include "src/variables.h"

enum {
  kSide = 16,
  kCanvas = 32,
  kParts = 4,
  kCellsAcross = 4,
  kUnit = 256,
  kResting = 0x120,
  kHalfRound = 128,
  kGrown = 0x200,
  kCountOfSecond = 60,
  kHidden = 0xf0,
  kFlips = 0xc000,
  kCellWords = 16,
  kTallMarker = 0x80,
};

static uint16 s_cells[kCellsAcross * kCellsAcross][kCellWords];
// The bomb's own entry, then the free ones it borrows for one picture.
static int s_slots[kParts];
static bool s_is_drawn;

// |sin| over half a round, sixty four at the top.
static const uint8 kPulse[33] = {
  0,
  3,
  6,
  9,
  12,
  15,
  18,
  21,
  24,
  27,
  30,
  32,
  35,
  38,
  40,
  43,
  45,
  47,
  49,
  51,
  53,
  54,
  56,
  57,
  59,
  60,
  61,
  61,
  62,
  63,
  63,
  63,
  64,
};

static int Scale(void) {
  if (super_bomb_indicator_unk2 <= 1 && follower_dropped)
    return kGrown - super_bomb_indicator_unk1 * kUnit / kCountOfSecond;
  int step = (frame_counter % kHalfRound) >> 1;
  int swing = kPulse[step <= 32 ? step : 64 - step];
  return frame_counter & kHalfRound ? kResting + swing : kResting - swing;
}

static int SourceDot(const Ppu *ppu, uint16 look, int x, int y) {
  if (look & 0x4000) x = kSide - 1 - x;
  if (look & 0x8000) y = kSide - 1 - y;
  int page = look & 0x100 ? ppu->objTileAdr2 : ppu->objTileAdr1;
  int cell = (((look & 0xff) + (y >> 3) * 16) & 0xf0) | (((look & 0xf) + (x >> 3)) & 0xf);
  const uint16 *words = &ppu->vram[(page + cell * kCellWords + (y & 7)) & 0x7fff];
  int shift = 7 - (x & 7);
  return (words[0] >> shift & 1) | (words[0] >> (shift + 8) & 1) << 1 | (words[8] >> shift & 1) << 2 | (words[8] >> (shift + 8) & 1) << 3;
}

static void PutDot(int x, int y, int dot) {
  uint16 *words = s_cells[(y >> 3) * kCellsAcross + (x >> 3)] + (y & 7);
  int shift = 7 - (x & 7);
  words[0] |= (dot & 1) << shift | (dot >> 1 & 1) << (shift + 8);
  words[8] |= (dot >> 2 & 1) << shift | (dot >> 3 & 1) << (shift + 8);
}

static void Draw(const Ppu *ppu, uint16 look, int scale) {
  int side = kSide * scale / kUnit;
  if (side > kCanvas) side = kCanvas;
  int from = (kCanvas - side) / 2;
  memset(s_cells, 0, sizeof(s_cells));
  for (int y = 0; y < side; y++)
    for (int x = 0; x < side; x++)
      PutDot(from + x, from + y, SourceDot(ppu, look, x * kSide / side, y * kSide / side));
}

static bool IsFree(const Ppu *ppu, int slot) {
  return (ppu->oam[slot * 2] >> 8) == kHidden && g_oam_y_high[slot] == 0 && !g_oam_player[slot];
}

// The entries nearest to |slot| that show nothing. Returns how many of |wanted| were found.
static int FreeSlots(const Ppu *ppu, int slot, int *found, int wanted) {
  int count = 0;
  for (int far = 1; far < kLook_OamSlots && count < wanted; far++) {
    if (slot - far >= 0 && IsFree(ppu, slot - far)) found[count++] = slot - far;
    if (count < wanted && slot + far < kLook_OamSlots && IsFree(ppu, slot + far)) found[count++] = slot + far;
  }
  return count;
}

static void Place(Ppu *ppu, int slot, int part, Point16U at, uint16 look) {
  int x = (int16)at.x + (part & 1) * kSide, y = (int16)at.y + (part >> 1) * kSide, bit = (slot & 7) * 2;
  uint16 *high = &ppu->oam[0x100 + (slot >> 3)];
  ppu->oam[slot * 2] = (uint16)((x & 0xff) | (y & 0xff) << 8);
  ppu->oam[slot * 2 + 1] = look & ~kFlips;
  *high = (uint16)((*high & ~(3 << bit)) | (2 | (x >> 8 & 1)) << bit);
  g_oam_x_high[slot] = (uint8)(x >> 9);
  g_oam_y_high[slot] = g_oam_tall_budget ? (uint8)(kTallMarker + (y >> 8)) : 0;
  ppu->oamReplaceBank[slot] = kPpuReplaceStockRow;
  for (int q = 0; q < kParts; q++)
    ppu->oamReplaceCell[slot][q] = s_cells[((part >> 1) * 2 + (q >> 1)) * kCellsAcross + (part & 1) * 2 + (q & 1)];
}

static Point16U PlaceOf(const Ppu *ppu, int slot) {
  int x = (ppu->oam[slot * 2] & 0xff) | (ppu->oam[0x100 + (slot >> 3)] >> ((slot & 7) * 2) & 1) << 8;
  int y = ppu->oam[slot * 2] >> 8;
  x += g_oam_wide_budget ? (int8)g_oam_x_high[slot] * 512 : 0;
  if (g_oam_y_high[slot]) y += (int8)(uint8)(g_oam_y_high[slot] - kTallMarker) * 256;
  return (Point16U){(uint16)(x - kSide / 2), (uint16)(y - kSide / 2)};
}

int Looks_DrawnFor(int slot) {
  for (int part = 0; s_is_drawn && part < kParts; part++)
    if (s_slots[part] == slot) return s_slots[0];
  return slot;
}

void LookBigBomb_End(void) {
  s_is_drawn = false;
}

void LookBigBomb_Apply(Ppu *ppu) {
  if (!Handheld(kHandheld_BigBombPulses)) return;
  for (int i = 0; i < kLook_OamSlots; i++) {
    const LookEntry *entry = LookWatch_Entry(ppu, i);
    if (entry == NULL || !(entry->marks & kLookMark_BigBomb)) continue;
    s_slots[0] = i;
    if (FreeSlots(ppu, i, s_slots + 1, kParts - 1) < kParts - 1 || !Looks_TakeBank(ppu, kLook_FlameBank)) return;
    if (ppu->oamReplaceBank[i] != kPpuReplaceNone) return;
    uint16 look = ppu->oam[i * 2 + 1];
    Point16U at = PlaceOf(ppu, i);
    Draw(ppu, look, Scale());
    for (int part = 0; part < kParts; part++) Place(ppu, s_slots[part], part, at, look);
    s_is_drawn = true;
    return;
  }
}
