/* @layer core-game-hooks @kind native */
/**
 * The thief boss of arena 0xEC, shared between its files: the fight (gba_boss_blind.c), how it
 * starts (gba_boss_blind_intro.c), the count of hits and heads (gba_boss_blind_rounds.c) and the
 * loose heads (gba_boss_blind_head.c).
 */
#ifndef ZELDA3_GBA_BOSS_BLIND_INTERNAL_H_
#define ZELDA3_GBA_BOSS_BLIND_INTERNAL_H_

#include "src/types.h"

enum {
  kBlindType = 0xce,
  kBlindArenaPalette = 9,
  kBlindHitGuardTime = 0x30,
};

// What a sprite of the boss's type is, kept in its sprite_A.
enum {
  kBlindPart_Body = 0,
  kBlindPart_Head = 2,
  kBlindPart_StruckHead = 3,
  kBlindPart_Laser = 0x80,
};

// The body's states, kept in its sprite_C. The last three are the cartridge's own.
enum {
  kBlind_Retreat = 1,
  kBlind_InRobe = 6,
  kBlind_Rerobe = 7,
  kBlind_Wait = 8,
  kBlind_ShutDoors = 9,
  kBlind_Appear = 10,
};

void GbaBlind_SetTouchDamage(int k);

/** The figure that waits for the player, the shut doors and his appearance. */
void GbaBlind_RunIntro(int k);
/** He backs away to the top of the room after he appears. */
void GbaBlind_RunRetreat(int k);

/** The heads still out. */
uint8 GbaBlind_HeadsLeft(int body);
/** A sword hit on the body. The third of a round lets the heads out. */
void GbaBlind_CountHit(int k);

#endif  // ZELDA3_GBA_BOSS_BLIND_INTERNAL_H_
