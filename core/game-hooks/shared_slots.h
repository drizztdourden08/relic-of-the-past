/* @layer core-game-hooks @kind native */
#ifndef GAME_HOOKS_SHARED_SLOTS_H
#define GAME_HOOKS_SHARED_SLOTS_H

#include "src/types.h"

enum {
  kShared_BlueBoomerang = 0x01,
  kShared_RedBoomerang = 0x02,
  kShared_Shovel = 0x04,
  kShared_Flute = 0x08,
  kShared_FluteAwake = 0x10,
  kShared_Mushroom = 0x20,
  kShared_Powder = 0x40,
  kShared_BothBows = 0x80,
  kHudItem_Bow = 1,
  kHudItem_Boomerang = 2,
};

uint8 GameHook_SharedSlotsHeld(void);
// The tier held of family |family|, in the order of progressive_grants.c.
int GameHook_ProgressiveTierHeld(int family);
uint8 GameHook_SlotReceiptValue(uint8 item, uint8 held, int arriving);
bool GameHook_SetSharedSlot(int hud_item, int value);
void GameHook_SharedSlotSetExactly(uint8 hud_item);
void GameHook_EquipFromSharedSlot(uint8 hud_item, bool split_cells);
bool GameHook_SharedCellHeld(uint8 hud_item, bool vanilla_held);
void GameHook_MenuSwapsSharedSlot(void);
void GameHook_MarkSwappableItem(uint16 *menu);

#endif  // GAME_HOOKS_SHARED_SLOTS_H
