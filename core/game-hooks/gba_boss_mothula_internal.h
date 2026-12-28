/* @layer core-game-hooks @kind native */
/**
 * The winged boss of arena 0xAD, shared between its files: the fight (gba_boss_mothula.c) and the
 * circling flight with its copies (gba_boss_mothula_circle.c).
 */
#ifndef ZELDA3_GBA_BOSS_MOTHULA_INTERNAL_H_
#define ZELDA3_GBA_BOSS_MOTHULA_INTERNAL_H_

#include "src/types.h"

enum {
  kMothulaBossFlag = 2,
  kMothulaTouchDamageClass = 7,
};

// The states, as the cartridge counts them. The last two are its own.
enum {
  kMothula_Rest,
  kMothula_Rise,
  kMothula_Fly,
  kMothula_Beams,
  kMothula_Circle,
  kMothula_Copy,
};

/** The slots that hold a moth, the boss and its copies alike. */
int GbaMothula_CountSlots(void);
void GbaMothula_EnterCircle(int k);
void GbaMothula_Circle(int k);
void GbaMothula_Copy(int k);

#endif  // ZELDA3_GBA_BOSS_MOTHULA_INTERNAL_H_
