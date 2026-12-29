/* @layer core-game-hooks @kind native */
// The way in and out for shared progress. The host reads the save block as it stands, works out what is new
// here and what is missing, and hands the missing part back as steps. Which byte is merged how is the host's
// table; this file only knows how a byte is written so that the running game follows: a room word through its
// live copy, a key count through the one on the HUD, gear with its graphics and colors.
//
// Both calls work only while the game is quiet, and the host asks again until it is. The story stage is the
// one value that waits longer: it decides who stands in an area, so it lands when the player leaves.
#include "game_hooks_internal.h"
#include "cheat_inventory.h"
#include "gba_alttp.h"
#include "shared_progress.h"
#include "src/player.h"

enum {
  kBlockBytes = 0x500,
  kRoomBytes = 0x280,
  kKeysAt = 0x37c,
  kKeySlots = 16,
  kStageAt = 0x3c5,
  kStepBytes = 4,
  kLiveAt = kBlockBytes,  // the loaded room and its own flags, behind the block
  kNoRoom = 0xffff,
  kOverworldAt = 0x280,
  kItemTaken = 0x40,
  kNoKeys = 0xff,
  kFullHeart = 8,
  kMaxHearts = 160,
  kBottles = 4,
};

// What a step does with its value.
enum {
  kStep_Or = 0,
  kStep_Set = 1,
  kStep_Add = 2,     // a signed change
  kStep_Hearts = 3,  // a signed number of heart pieces, four to a container
  kStep_Bottle = 4,  // a new bottle holding the value
  kStep_Kinds = 5,
};

static uint8 s_block[kBlockBytes + 4];
static uint8 s_stage;  // the stage that waits for the player to leave, 0 for none
static uint16 s_stage_place;

bool SharedProgress_Open(void) { return (enhanced_features5 & kSharedProgress_Gate) != 0; }

bool SharedProgress_Quiet(void) {
  bool in_play = main_module_index == MODULE_DUNGEON || main_module_index == MODULE_OVERWORLD || GameHook_IsOverworldSpecialArea();
  if (!in_play || submodule_index != 0 || flag_is_link_immobilized) return false;
  if (link_item_in_hand || link_position_mode || link_player_handler_state == kPlayerState_AsleepInBed) return false;
  return player_near_pit_state == 0 && !GameHook_HoldUpReceiptLive();
}

// The slot of the key array the loaded dungeon counts in, or -1 outside one. The sewers share the castle's.
static int LiveKeySlot(void) {
  uint8 palace = (uint8)cur_palace_index_x2;
  if (!player_is_indoors || palace == 0xff || link_num_keys == kNoKeys) return -1;
  return (palace == 2 ? 0 : palace) >> 1;
}

static uint16 Place(void) {
  return player_is_indoors ? (uint16)(0x8000 | dungeon_room_index) : overworld_screen_index;
}

static void AddHearts(int pieces) {
  int held = (link_health_capacity / kFullHeart) * 4 + (link_heart_pieces & 3) + pieces;
  if (held < 0) return;
  link_heart_pieces = held & 3;
  link_health_capacity = (uint8)clampi((held >> 2) * kFullHeart, 0, kMaxHearts);
  if (link_health_current > link_health_capacity) link_health_current = link_health_capacity;
}

static void AddBottle(uint8 contents) {
  for (int i = 0; i < kBottles; i++) {
    if (link_bottle_info[i]) continue;
    link_bottle_info[i] = contents;
    if (!link_item_bottle_index) link_item_bottle_index = (uint8)(i + 1);
    return;
  }
}

// Redoes what the game derives from an inventory byte (cheat_inventory.c), when |at| is one.
static void AfterWrite(int at) {
  uint8 *byte = &g_ram[0xF000 + at];
  for (int slot = 0; slot < kCheatSlotCount; slot++)
    if (CheatInventory_Slot(slot) == byte) CheatInventory_AfterSlotWrite(slot, *byte);
}

static void WriteStep(uint8 kind, uint8 value, int at) {
  uint8 *byte = &g_ram[0xF000 + at];
  if (kind == kStep_Hearts) return AddHearts((int8)value);
  if (kind == kStep_Bottle) return AddBottle(value);
  if (kind == kStep_Or && at < kRoomBytes) return SharedRoom_Add(at >> 1, (uint16)(value << (at & 1) * 8));
  if (kind == kStep_Set && at == kStageAt) {
    s_stage = value;
    s_stage_place = Place();
    return;
  }
  uint8 before = *byte;
  if (kind == kStep_Or) *byte |= value;
  else if (kind == kStep_Set) *byte = value;
  else *byte = (uint8)clampi((at - kKeysAt == LiveKeySlot() ? link_num_keys : *byte) + (int8)value, 0, 0xfe);
  if (at - kKeysAt == LiveKeySlot()) link_num_keys = *byte;
  if (*byte == before) return;
  AfterWrite(at);
  bool here = !player_is_indoors && at == kOverworldAt + (uint8)overworld_screen_index;
  if (here && (*byte & ~before & kItemTaken)) SharedPickup_Remove(-1);
}

// Address of this game's progress: the 0x500 bytes of the save block, with the loaded room's flags and the
// loaded dungeon's keys as they are now, then two words: the loaded room (0xffff for none) and the flags this
// game itself has for it, without a partner's. 0 while the gate is clear or the game is not quiet.
EMSCRIPTEN_KEEPALIVE
int WasmReadSharedProgress(void) {
  if (!SharedProgress_Open() || !SharedProgress_Quiet()) return 0;
  memcpy(s_block, &g_ram[0xF000], kBlockBytes);
  if (player_is_indoors && dungeon_room_index < kRoomBytes / 2)
    PutU16(s_block, dungeon_room_index * 2, SharedRoom_Word(dungeon_room_index));
  int slot = LiveKeySlot();
  if (slot >= 0 && slot < kKeySlots) s_block[kKeysAt + slot] = link_num_keys;
  int live = SharedRoom_Live();
  PutU16(s_block, kLiveAt, live < 0 ? kNoRoom : dungeon_room_index);
  PutU16(s_block, kLiveAt + 2, live < 0 ? 0 : (uint16)live);
  return (int)(uintptr_t)s_block;
}

// Takes |count| steps of four bytes: kind, value, and the place in the save block, little endian. All or
// none: 1 when taken, 0 while the gate is clear, the game is not quiet, or for a step out of range.
EMSCRIPTEN_KEEPALIVE
int WasmApplySharedProgress(const uint8 *steps, int count) {
  if (!SharedProgress_Open() || !SharedProgress_Quiet() || steps == NULL || count <= 0) return 0;
  for (int i = 0; i < count; i++) {
    const uint8 *step = steps + i * kStepBytes;
    if (step[0] >= kStep_Kinds || (step[2] | step[3] << 8) >= kBlockBytes) return 0;
  }
  for (int i = 0; i < count; i++) {
    const uint8 *step = steps + i * kStepBytes;
    WriteStep(step[0], step[1], step[2] | step[3] << 8);
  }
  Hud_RefreshIcon();
  return 1;
}

void GameHook_SharedProgressFrameEnd(void) {
  if (!SharedProgress_Open()) {
    s_stage = 0;
    return;
  }
  bool plays = main_module_index == MODULE_DUNGEON || main_module_index == MODULE_OVERWORLD || main_module_index == 14;
  if (s_stage && (!plays || Place() != s_stage_place)) {
    if (sram_progress_indicator < s_stage) sram_progress_indicator = s_stage;
    s_stage = 0;
  }
  SharedRoom_FrameEnd();
}
