/* @layer core-game-hooks @kind native */
/**
 * The four returning bosses of the second cartridge's dungeon.
 *
 * The cartridge runs the base game's boss routines and branches on the room id where its own
 * dungeon makes a boss stronger. Each of those branches is rebuilt here as a routine of its
 * own that calls the engine's helpers, so the engine's routines stay as they are and the base
 * game's fights cannot change.
 */
#ifndef ZELDA3_GBA_BOSS_H_
#define ZELDA3_GBA_BOSS_H_

#include "src/types.h"

/* The cartridge's room ids of the four arenas. */
enum {
  kGbaBossRoomHelmasaur = 0x69,
  kGbaBossRoomMothula = 0xad,
  kGbaBossRoomArrghus = 0xcd,
  kGbaBossRoomBlind = 0xec,
};

/* Entries of the boss tables asset, in the order the extraction packs them. */
enum {
  kGbaBossTableMaskStage,
  kGbaBossTableBlastX,
  kGbaBossTableBlastY,
};

/** The cartridge room id of the arena the player is in, or 0 outside the four arenas. */
uint8 GbaBoss_ArenaRoom(void);

/** The boss music starts (gba_boss_music.c). */
void GbaBoss_StartMusic(void);

/** One table of the boss tables asset. An empty block when the asset is absent. */
MemBlk GbaBoss_Table(int index);

void GbaBoss_HelmasaurKing(int k);
void GbaBoss_HelmasaurKingPrep(int k);
void GbaBoss_Mothula(int k);
void GbaBoss_MothulaPrep(int k);
void GbaBoss_MothulaBeam(int k);
void GbaBoss_Arrghus(int k);
void GbaBoss_ArrghusPrep(int k);
void GbaBoss_Arrghi(int k);
void GbaBoss_ArrghiPrep(int k);
bool GbaBoss_ArrghiZaps(int k);
bool GbaBoss_Blind(int k);
void GbaBoss_BlindPrep(int k);
void GbaBoss_BlindHead(int k);
void GbaBoss_BlindStruckHead(int k);
int GbaBoss_BlindSpawnHead(int k, uint8 delay);
int GbaBoss_BlindBody(void);
bool GbaBoss_BlindHeadHasHit(void);
void GbaBoss_BlindHeadHitsBody(int head, int body);

#endif  // ZELDA3_GBA_BOSS_H_
