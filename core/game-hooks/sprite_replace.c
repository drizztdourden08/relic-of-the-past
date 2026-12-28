/* @layer core-game-hooks @kind native */
// Sprite packs: a cast member drawn with a pack's own cells and colors.
//
// How an entry is known to belong to a cast member. A cell number says nothing by itself: the same
// tiles of a sheet are another person in another room, and a row of colors is shared by everyone on it.
// So an OAM entry is tagged by the draw that wrote it. The seam runs the handler between two readings of
// the OAM buffer; the entries that changed are that member's, whatever routine drew them, in every pose
// and every frame of every animation. Nothing is listed by hand.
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
  kOamBytes = kOamSlots * 4,
  kMaxGroups = 48,
  kNoGroup = 0xff,
  kNoTarget = 0xff,
};

typedef struct ReplaceGroup {
  uint8 targets[kReplaceGroupTargets];
  uint8 count;
  // An item's entries: their tiles count from |first_tile|, where its picture was streamed to.
  bool item;
  uint8 first_tile;
} ReplaceGroup;

typedef struct ReplaceBank {
  uint8 target, row, flags;
  const uint16 *colors;
} ReplaceBank;

static ReplaceGroup s_groups[kMaxGroups];
static int s_group_count;
static uint8 s_slot_group[kOamSlots];
static uint8 s_slot_bytes[kOamSlots][4];
static bool s_slot_item[kOamSlots];
static uint8 s_before[kOamBytes];
static int s_open = -1;
static bool s_frame_touched, s_tagged;

// What the last hand-over did, for the probe.
static ReplaceBank s_banks[kPpuReplaceBanks];
static int s_bank_count, s_last_slots, s_last_dropped;
static uint8 s_slot_target[kOamSlots];
static uint8 s_dropped[32];

static bool Dropped(int target) {
  return (s_dropped[target >> 3] >> (target & 7)) & 1;
}

static void ClearTags(void) {
  memset(s_slot_group, kNoGroup, sizeof(s_slot_group));
  memset(s_slot_item, 0, sizeof(s_slot_item));
  s_group_count = 0;
  s_tagged = false;
}

void SpriteReplace_Reset(void) {
  ClearTags();
  s_open = -1;
  s_frame_touched = false;
}

static bool GateOpen(void) {
  return (enhanced_features4 & kSpriteReplace_Gate) != 0 && ReplaceTable_Loaded();
}

// Keeps |group| for this frame. Its number, or -1 when no pack casts it or the frame has no room left.
static int AddGroup(const ReplaceGroup *group) {
  if (group->count == 0) return -1;
  if (!s_frame_touched) {
    ClearTags();
    s_frame_touched = true;
  }
  if (s_group_count >= kMaxGroups) return -1;
  s_groups[s_group_count] = *group;
  return s_group_count++;
}

// Opens a draw for the cast member (|kind|, |id|). False when no pack casts it here, or when another
// member's draw is still open (a handler that runs another sprite keeps the outer tag).
static bool Open(int kind, int id, int subtype) {
  if (!GateOpen() || s_open >= 0) return false;
  ReplaceGroup group = {0};
  group.count = (uint8)ReplaceTable_Cast(kind, id, subtype, group.targets, kReplaceGroupTargets);
  int added = AddGroup(&group);
  if (added < 0) return false;
  s_open = added;
  memcpy(s_before, oam_buf, kOamBytes);
  return true;
}

static void Close(void) {
  const uint8 *now = (const uint8 *)oam_buf;
  for (int i = 0; i < kOamSlots; i++) {
    if (memcmp(now + i * 4, s_before + i * 4, 4) == 0) continue;
    if (s_slot_item[i] && memcmp(now + i * 4, s_slot_bytes[i], 4) == 0) continue;
    s_slot_item[i] = false;
    s_slot_group[i] = (uint8)s_open;
    memcpy(s_slot_bytes[i], now + i * 4, 4);
    s_tagged = true;
  }
  s_open = -1;
}

void GameHook_ReplaceRunSprite(int k, void (*run)(int k)) {
  bool tagged = Open(kReplaceCast_Sprite, sprite_type[k], sprite_E[k]);
  run(k);
  if (tagged) Close();
}

void GameHook_ReplaceRun(int kind, int id, void (*run)(void)) {
  bool tagged = Open(kind, id, 0xff);
  run();
  if (tagged) Close();
}

void SpriteReplace_TagItem(int item, const OamEnt *from, const OamEnt *to) {
  if (!GateOpen() || from >= to) return;
  ReplaceGroup group = {.item = true, .first_tile = from->charnum};
  if (item >= 0) group.count = (uint8)ReplaceTable_Cast(kReplaceCast_Item, item, 0xff, group.targets, kReplaceGroupTargets);
  int added = AddGroup(&group);
  if (added < 0 && s_open < 0) return;
  for (const OamEnt *e = from; e < to; e++) {
    int slot = (int)(e - oam_buf);
    if (slot < 0 || slot >= kOamSlots) continue;
    s_slot_group[slot] = added < 0 ? kNoGroup : (uint8)added;
    s_slot_item[slot] = true;
    memcpy(s_slot_bytes[slot], e, 4);
  }
  if (added >= 0) s_tagged = true;
}

void GameHook_ReplaceFrameEnd(void) {
  if (!s_frame_touched && s_tagged) ClearTags();
  s_frame_touched = false;
}

// The bank for |target|'s colors on |row|: one already handed out this frame, a new one, the row's own
// colors when the pack brings none for it, or kPpuReplaceNone when all eight banks are taken.
static int BankFor(int target, int row) {
  for (int i = 0; i < s_bank_count; i++)
    if (s_banks[i].target == target && s_banks[i].row == row) return i;
  uint8 flags = 0;
  const uint16 *colors = ReplaceTable_Palette(target, row, &flags);
  if (colors == NULL) return kPpuReplaceStockRow;
  if (s_bank_count >= kPpuReplaceBanks) return kPpuReplaceNone;
  s_banks[s_bank_count] = (ReplaceBank){(uint8)target, (uint8)row, flags, colors};
  return s_bank_count++;
}

// Fills slot |i|'s cells from its tags. Returns the target it draws, or kNoTarget.
static int SlotCells(Ppu *ppu, int i) {
  const ReplaceGroup *group = &s_groups[s_slot_group[i]];
  int oam1 = ppu->oam[i * 2 + 1], target = kNoTarget;
  bool large = (ppu->oam[0x100 + (i >> 3)] >> ((i & 7) * 2 + 1)) & 1;
  const uint8 *sheets = &sprite_gfx_subset_0;
  for (int q = 0; q < 4; q++) {
    ppu->oamReplaceCell[i][q] = NULL;
    if (q != 0 && !large) continue;
    int tile = ((((oam1 & 0xff) >> 4) + (q >> 1)) << 4 | (((oam1 & 0xf) + (q & 1)) & 0xf)) & 0xff;
    int sheet = (oam1 & 0x100) ? sheets[tile >> 6] : kReplaceSheet_FirstPage;
    if (oam1 & 0x100) tile &= 0x3f;
    if (group->item) {
      int step = tile - group->first_tile;
      if (step & ~0x11) continue;
      sheet = kReplaceSheet_Item;
      tile = (step >> 3) | (step & 1);
    }
    uint8 found = kNoTarget, one = (uint8)target;
    const uint16 *cell = target == kNoTarget
                         ? ReplaceTable_Cell(sheet, tile, group->targets, group->count, &found)
                         : ReplaceTable_Cell(sheet, tile, &one, 1, &found);
    if (cell == NULL) continue;
    ppu->oamReplaceCell[i][q] = cell;
    target = found;
  }
  return target;
}

static bool SlotStillTagged(const Ppu *ppu, int i) {
  const uint8 *b = s_slot_bytes[i];
  return s_slot_group[i] != kNoGroup && ppu->oam[i * 2] == (b[0] | b[1] << 8) && ppu->oam[i * 2 + 1] == (b[2] | b[3] << 8);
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
  bool open = GateOpen();
  ReplaceIcons_HandOver(ppu, open && (render_flags & kPpuRenderFlags_NewRenderer) != 0);
  if (!s_tagged || !open) {
    if (ppu->replaceActive) {
      ppu->replaceActive = false;
      s_last_slots = s_bank_count = s_last_dropped = 0;
    }
    return;
  }
  s_bank_count = s_last_slots = s_last_dropped = 0;
  memset(s_slot_target, kNoTarget, sizeof(s_slot_target));
  memset(s_dropped, 0, sizeof(s_dropped));
  memset(ppu->oamReplaceBank, kPpuReplaceNone, sizeof(ppu->oamReplaceBank));
  for (int i = 0; i < kOamSlots; i++) {
    if (!SlotStillTagged(ppu, i)) continue;
    int target = SlotCells(ppu, i);
    if (target == kNoTarget || Dropped(target)) continue;
    int bank = BankFor(target, (ppu->oam[i * 2 + 1] >> 9) & 7);
    s_slot_target[i] = (uint8)target;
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
