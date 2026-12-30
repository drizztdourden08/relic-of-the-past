/* @layer core-game-hooks @kind native */
#include "gba_boss.h"

#include "gba_alttp_internal.h"
#include "gba_sword_parts.h"
#include "enemies/boss_arenas.h"

#include "src/variables.h"
#include "src/sprite.h"

enum {
  kTypeMothula = 0x88,
  kTypeMothulaBeam = 0x89,
  kTypeArrghus = 0x8c,
  kTypeArrghi = 0x8d,
  kTypeHelmasaurKing = 0x92,
  kTypeBlind = 0xce,
  kTypeAltarSword = 0x62,
  kBossDefeatedBit = 0x8000,
};

static uint8 ArenaRoomWithAnyBoss(void);

/**
 * The gate of every boss difference: the dungeon's data is loaded, its setting is on, the
 * player is indoors in one of its rooms, and that room is one of the four arenas. Anywhere
 * else the answer is 0 and the engine runs its own routine, and so it does for a boss that a
 * seed put here in place of the arena's own.
 */
uint8 GbaBoss_ArenaRoom(void) {
  return GameHook_GuestIsHere() ? 0 : ArenaRoomWithAnyBoss();
}

/** One of the four arenas, whichever boss of a seed stands in it. */
static uint8 ArenaRoomWithAnyBoss(void) {
  if (!GbaAlttp_IsPalaceActive() || !GbaAlttp_IsBankRoom(dungeon_room_index))
    return 0;
  uint8 room = (uint8)dungeon_room_index;
  if (room == kGbaBossRoomHelmasaur || room == kGbaBossRoomMothula || room == kGbaBossRoomArrghus || room == kGbaBossRoomBlind)
    return room;
  return 0;
}

MemBlk GbaBoss_Table(int index) {
  MemBlk tables = GbaAlttpAsset(kGbaAssetBossTables);
  if (tables.ptr == NULL || tables.size == 0)
    return (MemBlk){NULL, 0};
  return FindIndexInMemblk(tables, index);
}

/**
 * Run the cartridge's version of a boss sprite. Returns true when it ran, so the engine's
 * dispatch skips its own routine for this sprite this frame.
 */
bool GbaAlttp_RunBossSprite(int k) {
  uint8 room = GbaBoss_ArenaRoom();
  uint8 type = sprite_type[k];
  if (room == kGbaBossRoomHelmasaur && type == kTypeHelmasaurKing) {
    GbaBoss_HelmasaurKing(k);
  } else if (room == kGbaBossRoomMothula && type == kTypeMothula) {
    GbaBoss_Mothula(k);
  } else if (room == kGbaBossRoomMothula && type == kTypeMothulaBeam) {
    GbaBoss_MothulaBeam(k);
  } else if (room == kGbaBossRoomArrghus && type == kTypeArrghus) {
    GbaBoss_Arrghus(k);
  } else if (room == kGbaBossRoomArrghus && type == kTypeArrghi) {
    GbaBoss_Arrghi(k);
  } else if (room == kGbaBossRoomBlind && type == kTypeBlind) {
    return GbaBoss_Blind(k);
  } else if (type == kTypeAltarSword && GbaSwordParts_RoomPart() >= 0) {
    GbaAltarSword_Run(k);
  } else {
    return false;
  }
  return true;
}

/**
 * The arena's additions to a sprite the room just loaded, applied after the engine's own
 * preparation. A sprite spawned during the fight does not pass through here. The thief boss
 * goes first: the engine removes him when no maiden was led in, and the arena always has him.
 */
void GbaAlttp_BossAfterPrep(int k) {
  uint8 room = GbaBoss_ArenaRoom();
  uint8 type = sprite_type[k];
  if (room == kGbaBossRoomBlind && type == kTypeBlind) {
    GbaBoss_BlindPrep(k);
    return;
  }
  if (room == 0 || sprite_state[k] == 0)
    return;
  if (room == kGbaBossRoomHelmasaur && type == kTypeHelmasaurKing)
    GbaBoss_HelmasaurKingPrep(k);
  else if (room == kGbaBossRoomMothula && type == kTypeMothula)
    GbaBoss_MothulaPrep(k);
  else if (room == kGbaBossRoomArrghus && type == kTypeArrghus)
    GbaBoss_ArrghusPrep(k);
  else if (room == kGbaBossRoomArrghus && type == kTypeArrghi)
    GbaBoss_ArrghiPrep(k);
}

/** In the arenas a beaten boss is back on every visit: the room's defeated bit does not remove it. */
bool GbaAlttp_BossAlwaysReturns(void) {
  return ArenaRoomWithAnyBoss() != 0;
}

/** Whether touching this sprite with the sword shocks the player instead of hurting the sprite. */
bool GbaAlttp_BossZaps(int k) {
  return GbaBoss_ArenaRoom() == kGbaBossRoomArrghus && sprite_type[k] == kTypeArrghi && GbaBoss_ArrghiZaps(k);
}

/**
 * What a win gives in the arenas: the room is marked as beaten and no heart container drops.
 * Returns true when it did so, and the engine then skips its own reward.
 */
bool GbaAlttp_BossWinMarksRoom(void) {
  if (ArenaRoomWithAnyBoss() == 0)
    return false;
  dung_savegame_state_bits |= kBossDefeatedBit;
  return true;
}
