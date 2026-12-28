/* @layer core-game-hooks @kind native */
/**
 * The four parts of the Four Sword.
 *
 * Each of the four boss rooms of this dungeon holds one part of the sword (room table ROM
 * 0x081750a8, one bit each in the cartridge's byte 0x030038E3). In these rooms the cartridge's
 * prize tag gives no crystal and no heart container (ROM 0x0807a280): once the boss is beaten
 * it puts the sword on the altar (ROM 0x080d5188). The barrier of the hub throws every blow
 * back until all four bits are set (ROM 0x080f800e).
 *
 * The sword on the altar is not built yet. Until it is, a beaten boss counts as its part
 * taken. That is read from the room's own saved word, so nothing new is saved.
 */
#include "gba_alttp_internal.h"

#include "src/variables.h"

enum {
  kBossBeatenInRoom = 0x8000,
  kBossBeatenInSave = 0x800,
};

static bool BossIsBeaten(uint16 room) {
  if (room == dungeon_room_index)
    return (dung_savegame_state_bits & kBossBeatenInRoom) != 0;
  return (*SaveDungInfoFor(room) & kBossBeatenInSave) != 0;
}

bool GbaAlttp_HasFourSwordParts(void) {
  MemBlk rooms = GbaAlttpAsset(kGbaAssetSwordRooms);
  size_t count = rooms.size / sizeof(uint16);
  for (size_t i = 0; i < count; i++) {
    if (!BossIsBeaten(WORD(rooms.ptr[i * sizeof(uint16)])))
      return false;
  }
  return count != 0;
}

bool GbaAlttp_RunPrizeTag(int k) {
  if (!GbaAlttp_IsBakedRoomActive())
    return false;
  if (dung_savegame_state_bits & kBossBeatenInRoom)
    dung_hdr_tag[k] = 0;
  return true;
}

bool GbaAlttp_BarrierRepels(bool *repels) {
  if (!GbaAlttp_IsBakedRoomActive())
    return false;
  *repels = !GbaAlttp_HasFourSwordParts();
  return true;
}
