/* @layer core-game-hooks @kind native */
/**
 * Bank 1 of the per-room save words.
 *
 * The room grid's save array is 320 words wedged between other save data, so it cannot grow
 * in place. Rooms in the dungeon page (ids 0x200-0x2FF) keep their words in a second array placed in
 * unclaimed WRAM inside g_ram - save states snapshot it automatically, so their format does
 * not change. Bank-0 ids fall through to the original array untouched.
 *
 * SRAM persistence: the base block's three slots fill the cartridge layout completely, so the
 * bank's words live in the unused tail past the mirror copies. Only the dungeon's own rooms
 * are stored - the rest of the bank is empty by construction - which keeps a slot's extension
 * to one small fixed block.
 *
 * The block's last word holds the dungeon's own per-file flags, which sit in WRAM right after
 * the room words. Erasing a file forgets its block and copying a file copies it, so a new file
 * never inherits the dungeon's progress from the one that was in its place.
 */
#include "game_hooks_internal.h"
#include "gba_alttp_internal.h"
#include "mods/mod_hooks.h"

#include <string.h>

#include "src/types.h"
#include "src/variables.h"
#include "src/zelda_rtl.h"

#define save_dung_info_bank1 ((uint16 *)(g_ram + 0xE200))

enum {
  kBankFirstRoom = 0x200,
  kBankEndRoom = 0x300,
  kBankRooms = kBankEndRoom - kBankFirstRoom,
  /* Per-slot extension block in the SRAM tail, past the third slot's mirror. */
  kBankSramBase = 0x1E00,
  kBankSramSlotStride = 0x40,
  /* Written at the head of a block this code has actually stored, and checked before the block
     is believed. Save RAM that nothing has written reads as 0xff throughout, and a room word of
     0xffff does not decode as an empty room - it decodes as a finished one, every door opened,
     every chest taken and the boss dead. A dungeon whose bank had never been stored therefore
     came up already completed: bosses despawned on the frame they spawned, and the shutters they
     were meant to open were open on arrival. There is no format migration to do, because a block
     without this word is one nothing ever wrote. */
  kBankStoredMagic = 0x5242,
  kBankFlagsOffset = kBankSramSlotStride - 2,
  kBankSavedRoomsMax = (kBankFlagsOffset - 2) / 2,
  kBankSlots = 3,
};

#define palace_file_flags save_dung_info_bank1[kBankRooms]

static uint16 ReadWord(const uint8 *at) {
  return (uint16)(at[0] | at[1] << 8);
}

static void WriteWord(uint8 *at, uint16 word) {
  at[0] = (uint8)word;
  at[1] = (uint8)(word >> 8);
}

static uint8 *SlotBlock(int slot) {
  return g_zenv.sram + kBankSramBase + slot * kBankSramSlotStride;
}

bool GbaAlttp_PalaceFileFlag(uint16 flag) {
  return GbaAlttp_IsBankRoom(kBankFirstRoom) && (palace_file_flags & flag) != 0;
}

void GbaAlttp_SetPalaceFileFlag(uint16 flag, bool on) {
  if (!GbaAlttp_IsBankRoom(kBankFirstRoom))
    return;
  palace_file_flags = on ? (palace_file_flags | flag) : (palace_file_flags & ~flag);
}

int GbaAlttp_PalaceFileField(int shift) {
  return GbaAlttp_IsBankRoom(kBankFirstRoom) ? (palace_file_flags >> shift) & kGbaPalaceFieldMask : 0;
}

void GbaAlttp_SetPalaceFileField(int shift, int value) {
  if (!GbaAlttp_IsBankRoom(kBankFirstRoom))
    return;
  palace_file_flags = (uint16)((palace_file_flags & ~(kGbaPalaceFieldMask << shift)) | (value & kGbaPalaceFieldMask) << shift);
}

uint16 *SaveDungInfoFor(int room) {
  // Gated on the same predicate as every bank behaviour: with the dungeon absent or disabled,
  // every id - including glitched out-of-range ones - indexes the original array exactly as
  // vanilla does, out-of-bounds quirks and all.
  if (GbaAlttp_IsBankRoom((uint16)room))
    return &save_dung_info_bank1[room - kBankFirstRoom];
  return &save_dung_info[room];
}

/**
 * The bank's room words, from room 0x200 on, for the check polls. The base game's words are
 * WasmGetRoomFlags. Without the dungeon the answer is the empty region, so no check of it reads
 * as done.
 */
EMSCRIPTEN_KEEPALIVE
int WasmGetPalaceRoomFlags(void) {
  if (!FlagQueryGate() || !GbaAlttp_IsBankRoom(kBankFirstRoom))
    return (int)GatedEmpty();
  return (int)save_dung_info_bank1;
}

/** The dungeon's room list, so a slot stores only words that can ever be non-zero. */
static int BankRoomList(const uint16 **rooms) {
  MemBlk ids = GbaAlttpAsset(kGbaAssetRoomIds);
  *rooms = (const uint16 *)ids.ptr;
  int count = (int)(ids.size / sizeof(uint16));
  return count > kBankSavedRoomsMax ? kBankSavedRoomsMax : count;
}

void GameHook_BankSaveStore(int sram_offset) {
  Mods_FileSaved(sram_offset);
  // Fully inert when the dungeon is absent or disabled: no write anywhere, so a vanilla
  // profile's SRAM image is byte-identical to one produced without this code.
  if (!GbaAlttp_IsBankRoom(kBankFirstRoom))
    return;
  uint8 *dst = SlotBlock(sram_offset / 0x500);
  memset(dst, 0, kBankSramSlotStride);
  WriteWord(dst, kBankStoredMagic);
  const uint16 *rooms;
  int count = BankRoomList(&rooms);
  for (int i = 0; i < count; i++)
    WriteWord(dst + 2 + i * 2, *SaveDungInfoFor(rooms[i]));
  WriteWord(dst + kBankFlagsOffset, palace_file_flags & ~kGbaPalaceUnsavedBits);
}

void GameHook_BankSaveLoad(int sram_offset) {
  Mods_FileOpened(sram_offset);
  if (!GbaAlttp_IsBankRoom(kBankFirstRoom))
    return;
  /* The whole bank clears first: a slot that never visited the dungeon must not inherit
     another slot's progress through leftover WRAM. */
  memset(save_dung_info_bank1, 0, (kBankRooms + 1) * sizeof(uint16));
  const uint8 *src = SlotBlock(sram_offset / 0x500);
  if (ReadWord(src) != kBankStoredMagic)
    return;  /* nothing ever stored this slot's bank, so the cleared array is the truth */
  const uint16 *rooms;
  int count = BankRoomList(&rooms);
  for (int i = 0; i < count; i++)
    *SaveDungInfoFor(rooms[i]) = ReadWord(src + 2 + i * 2);
  palace_file_flags = ReadWord(src + kBankFlagsOffset);
}

/**
 * A file that is erased takes its block with it. Only a block this code stored is touched, so
 * save RAM that never held the dungeon keeps every byte.
 */
void GameHook_BankSaveErase(int slot) {
  if ((unsigned)slot >= kBankSlots || ReadWord(SlotBlock(slot)) != kBankStoredMagic)
    return;
  memset(SlotBlock(slot), 0, kBankSramSlotStride);
}

/** A copied file carries its block along; a source without one leaves the copy without one. */
void GameHook_BankSaveCopy(int to_slot, int from_slot) {
  if ((unsigned)to_slot >= kBankSlots || (unsigned)from_slot >= kBankSlots || to_slot == from_slot)
    return;
  GameHook_BankSaveErase(to_slot);
  if (ReadWord(SlotBlock(from_slot)) == kBankStoredMagic)
    memcpy(SlotBlock(to_slot), SlotBlock(from_slot), kBankSramSlotStride);
}

/**
 * Undo the same reading of unwritten memory inside an already-recorded snapshot.
 *
 * A save state carries the bank as it stood in WRAM, so one taken while the all-0xff block was
 * being believed has the finished-dungeon words baked into it, and loading it brings them back
 * however the block itself is fixed. A word of 0xffff is not a room anyone can be standing in -
 * it claims every door open and every chest taken in a room whose quadrants were never even
 * entered - so it is read here as the absence of a record, not as a record.
 */
void GbaAlttp_SanitizeSaveBank(void) {
  if (!GbaAlttp_IsBankRoom(kBankFirstRoom))
    return;
  for (int i = 0; i < kBankRooms; i++) {
    if (save_dung_info_bank1[i] == 0xffff)
      save_dung_info_bank1[i] = 0;
  }
}
