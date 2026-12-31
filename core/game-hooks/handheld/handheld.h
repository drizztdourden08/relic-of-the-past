/* @layer core-game-hooks @kind native */
// The differences of the handheld version as options, each one off unless the player or a seed asks.
//
// Every option is one recorded WRAM byte behind kRam_Handheld (features.h), kept in step by
// Handheld_Sync. 0 is the original game. A switch holds 1, a choice the number of its value, and a
// choice of tiers one bit a tier. Vanilla Safe reads every option as 0.
//
// Each option lives in a file of its own in this folder, which the build picks up by itself. The
// vendored code only gets the call.
#ifndef HANDHELD_H
#define HANDHELD_H

#include "src/types.h"
#include "handheld_slots.h"

/** The value of an option in the frame that runs. */
uint8 Handheld(int slot);

/** Writes the wanted values into WRAM. Call site: ZeldaRunFrame (zelda_rtl.c). */
void Handheld_Sync(void);

// ─── What breaks what (item_reach.c) ───

typedef enum ReachTool {
  kTool_Sword,
  kTool_Arrow,
  kTool_FireRod,
  kTool_BlueBoomerang,
  kTool_RedBoomerang,
  kTool_Powder,
  kTool_Hammer,
} ReachTool;

enum {
  kReach_Pot = 1,
  kReach_Grass = 2,
  kReach_Bush = 4,
  kReach_Sign = 8,
  kReach_LightRock = 16,
};

/** What |tool| breaks beside what the original game lets it break: kReach_* bits. */
uint8 ItemReach_Of(ReachTool tool);

/** Breaks the pot of the room at |x|, |y| if |tool| reaches pots. True when one broke. */
bool ItemReach_BreakPot(ReachTool tool, uint16 x, uint16 y);

/** True while a swing breaks pots. Call site: HandleItemTileAction_Dungeon (dungeon.c). */
bool GameHook_SwordBreaksPots(void);

/** One frame of a flying shot or boomerang. Call sites: ancilla.c. */
void GameHook_ShotReaches(ReachTool tool, int k);

/** A shot or boomerang that has no room to fly, since something stands right before Link. */
void GameHook_ShotBlocked(ReachTool tool);

/** One frame of a flying arrow. True when the arrow ended on a pot. Call site: ancilla.c. */
bool GameHook_ArrowReaches(int k);

#endif  // HANDHELD_H
