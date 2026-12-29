/* @layer core-game-hooks @kind native */
/**
 * The water boss of arena 0xCD, shared between its files: the boss (gba_boss_arrghus.c), what it
 * does on the water once its ring is gone (gba_boss_arrghus_swim.c) and the ring of small ones
 * (gba_boss_arrghi.c).
 */
#ifndef ZELDA3_GBA_BOSS_ARRGHUS_INTERNAL_H_
#define ZELDA3_GBA_BOSS_ARRGHUS_INTERNAL_H_

#include "src/types.h"

// The boss's states, as the cartridge counts them (table 0x0817CD78).
enum {
  kArrghus_Drift,
  kArrghus_Slow,
  kArrghus_SwellRing,
  kArrghus_Jump,
  kArrghus_Land,
  kArrghus_Swim,
  kArrghus_ToTop,
  kArrghus_Charge,
  kArrghus_StateCount,
};

enum { kArrghusTouchDamageClass = 7 };

/** Both axes at 32, one of them doubled at random. */
void GbaArrghus_SwimSpeed(int k);
void GbaArrghus_Swim(int k);
void GbaArrghus_GoToTop(int k);
void GbaArrghus_Charge(int k);

#endif  // ZELDA3_GBA_BOSS_ARRGHUS_INTERNAL_H_
