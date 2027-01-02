/* @layer core-game-hooks @kind native */
// What the items do to the ground beyond the original game: the calls of the vendored tool code.
#ifndef HANDHELD_TOOL_REACH_H
#define HANDHELD_TOOL_REACH_H

#include "handheld.h"

/** Breaks the outdoor tile at the pixel |x|, |y| if |tool| reaches it. True when one broke. */
bool ItemReach_BreakTile(ReachTool tool, uint16 x, uint16 y);

/**
 * The tool in Link's hand against the outdoor tile at column |x|, row pixel |y|. True when it broke,
 * and |attr| then holds what the tile was. Call site: Overworld_ToolAndTileInteraction (overworld.c).
 */
bool GameHook_ToolBreaksTile(uint16 *attr, uint16 x, uint16 y);

/** One step of the spin attack. Call site: LinkState_SpinAttack (player.c). */
void GameHook_SpinCutsUnder(void);

/** Moves the point the Shovel digs at. Call site: TileDetect_MainHandler (player.c). */
void GameHook_ShovelPoint(uint8 item, uint16 *x, uint16 *y);

#endif  // HANDHELD_TOOL_REACH_H
