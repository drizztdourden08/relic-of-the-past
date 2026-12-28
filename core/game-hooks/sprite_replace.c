/* @layer core-game-hooks @kind native */
// Sprite packs: a cast member drawn with a pack's own cells and colors.
//
// Which entries belong to a cast member is known from the draw that wrote them (sprite_replace_tags.c).
//
// What the PPU gets. Before a frame is drawn the tags become, per OAM slot, up to four cell pointers
// (one per 8x8 quarter) and a bank number. A quarter whose tile the pack does not draw keeps the game's
// own tile. Where the pack brings colors for the entry's row the pixels resolve against one of eight
// private CGRAM banks past the hardware's 256 entries (kPpuReplacePalBase), so no other sprite on that
// row changes color; where it does not, the pack's cells are drawn in the row's own colors. The layer
// bits of the entry are kept, so color math, priority and windows apply as they did.
//
// The game's own state is never written: no WRAM, no VRAM, no OAM, nothing in the save block. With the
// gate clear, under Vanilla Safe (GameHook_ParityMask strips the bit) or with no table, no entry is
// tagged, the PPU's switch stays off and every frame is drawn byte for byte as before.
#include "game_hooks_internal.h"
#include "sprite_replace.h"
#include "sprite_replace_table.h"
#include "snes/ppu.h"

enum {
  kOamSlots = 128,
  kNoTarget = kReplaceNoTarget,
};

typedef struct ReplaceBank {
  uint8 row, flags;
  const uint16 *colors;
} ReplaceBank;

// What the last hand-over did, for the probe.
static ReplaceBank s_banks[kPpuReplaceBanks];
static int s_bank_count, s_last_slots, s_last_dropped;
static uint16 s_slot_target[kOamSlots];
static uint8 s_dropped[kReplaceMaxTargets / 8];

static bool Dropped(int target) {
  return (s_dropped[target >> 3] >> (target & 7)) & 1;
}

// The bank for |target|'s colors on |row|: one that already holds these colors this frame, a new one, the
// row's own colors when the pack brings none for it, or kPpuReplaceNone when all eight banks are taken.
static int BankFor(int target, int row) {
  uint8 flags = 0;
  const uint16 *colors = ReplaceTable_Palette(target, row, &flags);
  if (colors == NULL) return kPpuReplaceStockRow;
  for (int i = 0; i < s_bank_count; i++) {
    const ReplaceBank *bank = &s_banks[i];
    if (bank->row == row && bank->flags == flags && memcmp(bank->colors, colors, 32) == 0) return i;
  }
  if (s_bank_count >= kPpuReplaceBanks) return kPpuReplaceNone;
  s_banks[s_bank_count] = (ReplaceBank){(uint8)row, flags, colors};
  return s_bank_count++;
}

// The targets of |group| that may own an entry on |row|, those with colors for that row first: two persons of
// one scene may share a tile and differ in the row they wear. In a scene a target with colors for other rows
// only is left out, because the entry is somebody else's. Returns how many.
static int Wearers(const ReplaceGroup *group, int row, uint16 *order) {
  int count = 0;
  uint8 flags;
  for (int i = 0; i < group->count; i++)
    if (ReplaceTable_Palette(group->targets[i], row, &flags) != NULL) order[count++] = group->targets[i];
  for (int i = 0; i < group->count; i++) {
    if (ReplaceTable_Palette(group->targets[i], row, &flags) != NULL) continue;
    if (!group->scene || !ReplaceTable_HasColors(group->targets[i])) order[count++] = group->targets[i];
  }
  return count;
}

// Fills slot |i|'s cells from the group that drew it. Returns the target it draws, or kNoTarget.
static int SlotCells(Ppu *ppu, const ReplaceGroup *group, int i) {
  int oam1 = ppu->oam[i * 2 + 1], target = kNoTarget;
  bool large = (ppu->oam[0x100 + (i >> 3)] >> ((i & 7) * 2 + 1)) & 1;
  const uint8 *sheets = &sprite_gfx_subset_0;
  uint16 order[kReplaceGroupTargets];
  int wearers = Wearers(group, (oam1 >> 9) & 7, order);
  int page = (oam1 & 0x100) ? ppu->objTileAdr2 : ppu->objTileAdr1;
  for (int q = 0; q < 4; q++) {
    ppu->oamReplaceCell[i][q] = NULL;
    if (q != 0 && !large) continue;
    int chr = ((((oam1 & 0xff) >> 4) + (q >> 1)) << 4 | (((oam1 & 0xf) + (q & 1)) & 0xf)) & 0xff, tile = chr;
    int sheet = (oam1 & 0x100) ? sheets[tile >> 6] : kReplaceSheet_FirstPage;
    if (oam1 & 0x100) tile &= 0x3f;
    if (group->item) {
      int step = tile - group->first_tile;
      if (step & ~0x11) continue;
      sheet = kReplaceSheet_Item;
      tile = (step >> 3) | (step & 1);
    }
    uint16 found = kNoTarget, one = (uint16)target;
    const uint16 *targets = target == kNoTarget ? order : &one;
    int count = target == kNoTarget ? wearers : 1;
    const uint16 *cell = ReplaceTable_Cell(sheet, tile, targets, count, &found);
    if (cell == NULL && !group->item)
      cell = ReplaceTable_Streamed(&ppu->vram[(page + (chr << 4)) & 0x7fff], targets, count, group->scene, &found);
    if (cell == NULL) continue;
    ppu->oamReplaceCell[i][q] = cell;
    target = found;
  }
  return target;
}

// A target that found no free bank is drawn as the game draws it, whole, so a person is never half
// in pack colors and half in the row's.
static void DropTarget(Ppu *ppu, int target) {
  for (int i = 0; i < kOamSlots; i++) {
    if (s_slot_target[i] != target) continue;
    s_slot_target[i] = kNoTarget;
    ppu->oamReplaceBank[i] = kPpuReplaceNone;
  }
  s_dropped[target >> 3] |= (uint8)(1 << (target & 7));
  s_last_dropped++;
}

void GameHook_ReplaceHandOver(Ppu *ppu, uint32 render_flags) {
  bool open = ReplaceTags_GateOpen();
  ReplaceIcons_HandOver(ppu, open && (render_flags & kPpuRenderFlags_NewRenderer) != 0);
  if (!ReplaceTags_Any() || !open) {
    if (ppu->replaceActive) {
      ppu->replaceActive = false;
      s_last_slots = s_bank_count = s_last_dropped = 0;
    }
    return;
  }
  s_bank_count = s_last_slots = s_last_dropped = 0;
  memset(s_slot_target, 0xff, sizeof(s_slot_target));
  memset(s_dropped, 0, sizeof(s_dropped));
  memset(ppu->oamReplaceBank, kPpuReplaceNone, sizeof(ppu->oamReplaceBank));
  for (int i = 0; i < kOamSlots; i++) {
    const ReplaceGroup *group = ReplaceTags_Group(ppu, i);
    if (group == NULL) continue;
    int target = SlotCells(ppu, group, i);
    if (target == kNoTarget || Dropped(target)) continue;
    int bank = BankFor(target, (ppu->oam[i * 2 + 1] >> 9) & 7);
    s_slot_target[i] = (uint16)target;
    ppu->oamReplaceBank[i] = (uint8)bank;
    if (bank == kPpuReplaceNone) DropTarget(ppu, target);
  }
  for (int i = 0; i < kOamSlots; i++)
    s_last_slots += ppu->oamReplaceBank[i] != kPpuReplaceNone;
  for (int i = 0; i < s_bank_count; i++)
    ReplacePalette_Fill(&ppu->cgram[kPpuReplacePalBase + i * 16], s_banks[i].colors, s_banks[i].row,
                        (s_banks[i].flags & kReplacePalette_FollowsGame) != 0, ppu->cgram);
  ppu->replaceActive = s_last_slots != 0;
}

void GameHook_ReplaceDrawEnd(Ppu *ppu) {
  ReplaceIcons_DrawEnd(ppu);
}

// What the last drawn frame replaced, for a test that follows a pack: 0 the PPU's switch, 1 the slots
// redrawn, 2 the banks in use, 3 the targets left as the game draws them for want of a bank, 4 whether a
// table is loaded, 5 whether the gate is open in WRAM, 6 the item tiles on the HUD layer. -1 without
// Developer Tools.
EMSCRIPTEN_KEEPALIVE
int WasmProbeSpriteReplace(int what) {
  if (!(g_wanted_gate_words[0] & kFeatures0_DeveloperTools)) return -1;
  switch (what) {
    case 0: return g_zenv.ppu->replaceActive;
    case 1: return s_last_slots;
    case 2: return s_bank_count;
    case 3: return s_last_dropped;
    case 4: return ReplaceTable_Loaded();
    case 5: return (enhanced_features4 & kSpriteReplace_Gate) != 0;
    case 6: return g_zenv.ppu->replaceIconCount;
  }
  return -1;
}
