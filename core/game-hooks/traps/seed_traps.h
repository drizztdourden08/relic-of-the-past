/* @layer core-game-hooks @kind native */
// The traps of a seed: items that hand over nothing and do something to Link (seed_traps.c), what they do
// (trap_effects.c), how they look in the world and over his head (trap_look.c, trap_picture.c).
#ifndef TRAPS_SEED_TRAPS_H
#define TRAPS_SEED_TRAPS_H

#include "src/types.h"

typedef enum TrapKind {
  kTrap_Bees = 0,
  kTrap_Bomb,
  kTrap_Pain,
  kTrap_Bunny,
  kTrap_Dizzy,
  kTrap_Thief,
  kTrap_Magic,
  kTrap_Bag,
  kTrapKinds,
} TrapKind;

// One receive id per kind, in the free span above the prize ids (dungeon_item_ids.h). Mirror:
// packages/game-data/src/data/traps/.
enum { kTrapFirstId = 0x91,
       kTrapLastId = kTrapFirstId + kTrapKinds - 1,
       kTrapReceipt = 0x45,
       kTrapPictureBytes = 128 };

static inline bool SeedTraps_IsTrapId(uint8 item) {
  return item >= kTrapFirstId && item <= kTrapLastId;
}

// The gate of the seed's tables, and the host set the traps up.
bool SeedTraps_Active(void);

// The receipt a trap goes through, and the trap it then waits as. Composes into GameHook_ResolveGrantItem.
uint8 SeedTraps_Resolve(uint8 item);
// The receipt about to come up is one the host delivers.
void SeedTraps_Delivered(void);
// True while |item| is the receipt of a trap: its goods are then zero.
bool SeedTraps_ReceiptPaysNothing(uint8 item);
// The hold-up receipt of |item| just decoded its tiles.
void SeedTraps_TilesDecoded(uint8 item);
void SeedTraps_FrameEnd(void);
// A save state just replaced the game: what ran before it ends, what it had waiting waits again.
void SeedTraps_StateLoaded(void);

// ─── trap_online.c ───
// Trap |kind| of a room just came, before the host counted it.
void TrapOnline_Note(int kind);
// The kind of the trap this file has and the room will send again, or -1. Forgets it.
int TrapOnline_TakeBack(void);

// ─── trap_effects.c ───
void TrapEffects_Set(int bees, int seconds, int take);
bool TrapEffects_CanStart(void);
void TrapEffects_Start(TrapKind kind);
void TrapEffects_Stop(void);
void TrapEffects_FrameEnd(void);

// The pad's high byte as the game reads it: the four directions are turned round while Link is dizzy.
uint8 GameHook_TrapPad(uint8 pad);

// ─── trap_look.c ───
// What trap |item| shows in the world: a native item, or the refill the skull is drawn over.
uint8 TrapLook_Of(uint8 item);
void TrapLook_Bind(uint8 item);
void TrapLook_FrameEnd(void);
// A save state was loaded with the receipt of trap |held| up (its kind plus one), 0 for none.
void TrapLook_StateLoaded(uint8 held);
void TrapLook_WriteWorldArt(uint8 grant);
uint8 TrapLook_WorldRow(uint8 grant, uint8 native);
uint8 TrapLook_WorldShape(uint8 grant, uint8 native);
uint8 TrapLook_HeldRow(uint8 item, uint8 native);
uint8 TrapLook_HeldShape(uint8 item, uint8 native);
void TrapLook_SpawnOffset(uint8 item, int *x, int *y);

const uint8 *TrapPicture_Skull(void);

#endif  // TRAPS_SEED_TRAPS_H
