/* @layer core-game-hooks @kind native */
/**
 * What the cartridge says about the person who gives the riddle quest: his property bytes, his
 * room, his texts and riddles, his drawn parts and the tiles those parts use.
 */
#include "gba_lumberjack_internal.h"
#include "handheld/riddle_lines.h"

#include <string.h>

#include "src/variables.h"

enum {
  kCarvingCount = 3,
  kPartSize = 5,
  kRecordEntry = 0,
  kTilesEntry = 1,
  kBasketEntry = 2,
  kTileBytes = 32,
  kTileRecord = 1 + kTileBytes,
  /* The second page of sprite tiles in video memory, addressed in words. */
  kSpritePageVram = 0x5000,
  kTileWords = 16,
  kRiddleTextsEntry = 0,
};

static uint16 WordAt(const uint8 *at) {
  return (uint16)(at[0] | at[1] << 8);
}

static const uint8 *Record(void) {
  if (!GbaAlttpQuestOn())
    return NULL;
  MemBlk record = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetLumberjack), kRecordEntry);
  if (record.size < kLumberjack_PartBytes || record.size < (size_t)kLumberjack_PartBytes + record.ptr[kLumberjack_PartCountByte] * kPartSize)
    return NULL;
  return record.ptr;
}

const uint8 *GbaLumberjack_Here(void) {
  const uint8 *record = Record();
  if (record == NULL || !player_is_indoors || dungeon_room_index != WordAt(record + kLumberjack_RoomWord))
    return NULL;
  return record;
}

int GbaAlttpRiddleCatchCooldown(void) {
  const uint8 *record = Record();
  return record != NULL ? record[kLumberjack_CooldownByte] : 0;
}

uint16 GbaLumberjack_Text(const uint8 *record, int which) {
  return RiddleLine_OfCartridge(WordAt(record + kLumberjack_TextWords + which * 2));
}

uint16 GbaLumberjack_RiddleText(int riddle) {
  MemBlk texts = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetRiddleQuest), kRiddleTextsEntry);
  if (riddle < 1 || (size_t)riddle * 2 > texts.size)
    return 0;
  return RiddleLine_OfCartridge(WordAt(texts.ptr + (riddle - 1) * 2));
}

bool GbaLumberjack_IsCarvingRiddle(const uint8 *record, int riddle) {
  for (int i = 0; i < kCarvingCount; i++) {
    if (record[kLumberjack_CarvingRiddles + i] == riddle)
      return true;
  }
  return false;
}

MemBlk GbaLumberjack_BasketPicture(void) {
  return FindIndexInMemblk(GbaAlttpAsset(kGbaAssetLumberjack), kBasketEntry);
}

// His parts use tiles the room's own sprite sheets hold other art for. They are written
// again whenever a sheet load has put the room's art back.
void GbaLumberjack_LoadTiles(void) {
  MemBlk tiles = FindIndexInMemblk(GbaAlttpAsset(kGbaAssetLumberjack), kTilesEntry);
  for (size_t at = 0; at + kTileRecord <= tiles.size; at += kTileRecord) {
    uint16 *slot = &g_zenv.vram[kSpritePageVram + tiles.ptr[at] * kTileWords];
    if (memcmp(slot, tiles.ptr + at + 1, kTileBytes) != 0)
      memcpy(slot, tiles.ptr + at + 1, kTileBytes);
  }
}
