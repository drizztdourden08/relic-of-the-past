/* @layer core-game-hooks @kind native */
// The way in and out for shared progress. The host reads the progress block, works out what is new here and
// what is missing, and hands the missing part back as steps. Which place is merged how is the host's table;
// this file only knows how a byte is written so that the running game follows: a room word through its live
// copy, a key count through the one on the HUD, gear with its graphics and colors.
//
// Both calls work only while the game is quiet, and the host asks again until it is. The story stage is the
// one value that waits longer: it decides who stands in an area, so it lands when the player leaves.
#include "game_hooks_internal.h"
#include "cheat_inventory.h"
#include "gba_alttp.h"
#include "shared_progress.h"
#include "src/player.h"

enum {
  kRoomBytes = 0x280,
  kBankFirstRoom = 0x200,
  kBankRooms = 0x100,
  kOverworldAt = 0x280,
  kAreas = 0x80,
  kKeysAt = 0x37c,
  kKeySlots = 16,
  kStageAt = 0x3c5,
  kStepBytes = 4,
  kItemTaken = 0x40,
  kNoKeys = 0xff,
};

static uint8 s_block[kShared_ReadBytes];
static uint8 s_stage;  // the stage that waits for the player to leave, 0 for none
static uint16 s_stage_place;

bool SharedProgress_Open(void) { return (enhanced_features5 & kSharedProgress_Gate) != 0; }

bool SharedProgress_Quiet(void) {
  bool in_play = main_module_index == MODULE_DUNGEON || main_module_index == MODULE_OVERWORLD || GameHook_IsOverworldSpecialArea();
  if (!in_play || submodule_index != 0 || flag_is_link_immobilized) return false;
  if (link_item_in_hand || link_position_mode || link_player_handler_state == kPlayerState_AsleepInBed) return false;
  return player_near_pit_state == 0 && !GameHook_HoldUpReceiptLive();
}

void SharedProgress_AfterWrite(const uint8 *byte) {
  for (int slot = 0; slot < kCheatSlotCount; slot++)
    if (CheatInventory_Slot(slot) == byte) CheatInventory_AfterSlotWrite(slot, *byte);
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

// Where the block keeps the word of |room|, or -1 for a room no file has.
static int PlaceOfRoom(int room) {
  if (room < kRoomBytes / 2) return room * 2;
  return GbaAlttp_IsBankRoom((uint16)room) ? kShared_BankAt + (room - kBankFirstRoom) * 2 : -1;
}

static void OrStep(uint8 value, int at) {
  uint16 bits = (uint16)(value << (at & 1) * 8);
  if (at < kRoomBytes) SharedRoom_Add(at >> 1, bits);
  if (at < kShared_SaveBytes) return;
  if (at >= kShared_SecretsAt) return SharedArea_OpenSecrets((at - kShared_SecretsAt) >> 1, bits);
  if (!GbaAlttp_IsBankRoom(kBankFirstRoom)) return;
  if (at < kShared_BankFlagsAt) SharedRoom_Add(kBankFirstRoom + ((at - kShared_BankAt) >> 1), bits);
  else GbaAlttp_SetPalaceFileFlag(bits, true);
}

static void SaveStep(uint8 kind, uint8 value, int at) {
  uint8 *byte = &g_ram[0xF000 + at];
  if (kind == kSharedStep_Set && at == kStageAt) {
    s_stage = value;
    s_stage_place = Place();
    return;
  }
  if (at >= kOverworldAt && at < kOverworldAt + kAreas) value &= SharedArea_KnownFlags(at - kOverworldAt);
  uint8 before = *byte;
  bool live_keys = at - kKeysAt == LiveKeySlot();
  if (kind == kSharedStep_Or) *byte |= value;
  else if (kind == kSharedStep_Set) *byte = value;
  else *byte = (uint8)clampi((live_keys ? link_num_keys : *byte) + (int8)value, 0, 0xfe);
  if (live_keys) link_num_keys = *byte;
  if (*byte == before) return;
  SharedProgress_AfterWrite(byte);
  if (at != kOverworldAt + SharedArea_Loaded()) return;
  if (*byte & ~before & kItemTaken) SharedPickup_Remove(-1);
  SharedArea_Flags(*byte & ~before);
}

static void WriteStep(uint8 kind, uint8 value, int at) {
  if (at >= kRoomBytes && at < kShared_SaveBytes) return SaveStep(kind, value, at);
  if (at >= kShared_ValuesAt && at < kShared_ValuesEnd) return SharedValues_Write(kind, value, at);
  if (kind == kSharedStep_Or) OrStep(value, at);
}

// Address of this game's progress in the places of shared_progress.h: the save block with the loaded room's
// flags and the loaded dungeon's keys as they are now, what is loaded, the extra dungeon and the values.
// 0 while the gate is clear or the game is not quiet.
EMSCRIPTEN_KEEPALIVE
int WasmReadSharedProgress(void) {
  if (!SharedProgress_Open() || !SharedProgress_Quiet()) return 0;
  memset(s_block, 0, sizeof(s_block));
  memcpy(s_block, &g_ram[0xF000], kShared_SaveBytes);
  if (GbaAlttp_IsBankRoom(kBankFirstRoom))
    for (int i = 0; i <= kBankRooms; i++) PutU16(s_block, kShared_BankAt + i * 2, *(SaveDungInfoFor(kBankFirstRoom) + i));
  int live = SharedRoom_Live(), at = live < 0 ? -1 : PlaceOfRoom(GameHook_RoomInPlay());
  if (at >= 0) PutU16(s_block, at, SharedRoom_Word(GameHook_RoomInPlay()));
  int slot = LiveKeySlot();
  if (slot >= 0 && slot < kKeySlots) s_block[kKeysAt + slot] = link_num_keys;
  PutU16(s_block, kShared_LoadedAt, at < 0 ? kShared_NoPlace : at);
  PutU16(s_block, kShared_LoadedAt + 2, at < 0 ? 0 : (uint16)live);
  PutU16(s_block, kShared_LoadedAt + 4, SharedArea_Loaded());
  PutU16(s_block, kShared_LoadedAt + 6, SharedArea_Secrets());
  SharedValues_Read(s_block + kShared_ValuesAt);
  return (int)(uintptr_t)s_block;
}

// Takes |size| bytes of steps, four each: kind, value, and the place, little endian. All or none: 1 when taken,
// 0 while the gate is clear, the game is not quiet, or for a step out of range.
EMSCRIPTEN_KEEPALIVE
int WasmApplySharedProgress(const uint8 *steps, int size) {
  int count = size / kStepBytes;
  if (!SharedProgress_Open() || !SharedProgress_Quiet() || steps == NULL || count <= 0) return 0;
  for (int i = 0; i < count; i++) {
    const uint8 *step = steps + i * kStepBytes;
    if (step[0] >= kSharedStep_Kinds || (step[2] | step[3] << 8) >= kShared_StepsEnd) return 0;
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
  SharedArea_FrameEnd();
}
