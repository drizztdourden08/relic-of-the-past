/* @layer core-game-hooks @kind native */
// Sprite packs: who drew each OAM entry of the frame (sprite_replace.c shows the pack's cells for them).
//
// How an entry is known to belong to a cast member. A cell number says nothing by itself: the same
// tiles of a sheet are another person in another room, and a row of colors is shared by everyone on it.
// So an OAM entry is tagged by the draw that wrote it. The seam runs the handler between two readings of
// the OAM buffer; the entries that changed are that member's, whatever routine drew them, in every pose
// and every frame of every animation. Nothing is listed by hand.
#include "game_hooks_internal.h"
#include "sprite_replace.h"
#include "sprite_replace_table.h"
#include "snes/ppu.h"
#include "mods/mod_hooks.h"
#include "handheld/look_parts.h"
#include "mods/mod_items.h"
#include "mods/mod_people.h"

enum {
  kOamSlots = 128,
  kOamBytes = kOamSlots * 4,
  kMaxGroups = 48,
  kNoGroup = 0xff,
};

static ReplaceGroup s_groups[kMaxGroups];
static int s_group_count;
static uint8 s_slot_group[kOamSlots];
static uint8 s_slot_bytes[kOamSlots][4];
static bool s_slot_item[kOamSlots];
static uint8 s_before[kOamBytes];
static int s_open = -1;
static bool s_frame_touched, s_tagged;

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

bool ReplaceTags_GateOpen(void) {
  return ReplaceTable_Loaded() && ((enhanced_features4 & kSpriteReplace_Gate) != 0 || ModPeople_Any() || ModItems_Any());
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
  if (!ReplaceTags_GateOpen() || s_open >= 0) return false;
  ReplaceGroup group = {.scene = kind == kReplaceCast_Credits || kind == kReplaceCast_Intro, .person = kind == kReplaceCast_Person};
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
  if (Mods_TakesSprite(k)) return;
  bool person = ModPeople_Is(k);
  if (person && ModPeople_FallsDeep(k)) return;
  bool watched = ReplaceWatch_Open(kReplaceCast_Sprite, sprite_type[k], sprite_E[k], k);
  bool tagged = person ? Open(kReplaceCast_Person, ModPeople_Number(k), 0xff) : Open(kReplaceCast_Sprite, sprite_type[k], sprite_E[k]);
  LookWatch_OpenSprite(k);
  run(k);
  LookWatch_Close();
  if (tagged) Close();
  if (watched) ReplaceWatch_Close();
}

void GameHook_ReplaceRun(int kind, int id, void (*run)(void)) {
  bool watched = ReplaceWatch_Open(kind, id, 0xff, 0);
  bool tagged = Open(kind, id, 0xff);
  if (kind == kReplaceCast_Follower) LookWatch_OpenFollower();
  run();
  LookWatch_Close();
  if (tagged) Close();
  if (watched) ReplaceWatch_Close();
}

void GameHook_ReplaceRunAncilla(int type, int k, void (*run)(uint8 type, int k)) {
  bool watched = ReplaceWatch_Open(kReplaceCast_Ancilla, type, 0xff, k);
  bool tagged = Open(kReplaceCast_Ancilla, type, 0xff);
  run((uint8)type, k);
  if (tagged) Close();
  if (watched) ReplaceWatch_Close();
}

void SpriteReplace_TagItem(int item, const OamEnt *from, const OamEnt *to) {
  ReplaceWatch_Item(from, to);
  if (!ReplaceTags_GateOpen() || from >= to) return;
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
  ReplaceWatch_FrameEnd();
  LookWatch_FrameEnd();
  if (!s_frame_touched && s_tagged) ClearTags();
  s_frame_touched = false;
}

bool ReplaceTags_Any(void) { return s_tagged; }

const ReplaceGroup *ReplaceTags_Group(const Ppu *ppu, int slot) {
  const uint8 *b = s_slot_bytes[slot];
  bool same = s_slot_group[slot] != kNoGroup && ppu->oam[slot * 2] == (b[0] | b[1] << 8) && ppu->oam[slot * 2 + 1] == (b[2] | b[3] << 8);
  return same ? &s_groups[s_slot_group[slot]] : NULL;
}
