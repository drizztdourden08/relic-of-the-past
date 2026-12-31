/* @layer core-game-hooks @kind native */
// The HUD and the item menu of the game itself, the way the handheld version shows them. The picture
// options change the tilemap in video memory only, after the game's own upload, so what the game
// keeps in its memory stays the same with an option on or off.
#ifndef HANDHELD_MENUS_H
#define HANDHELD_MENUS_H

#include "src/types.h"

/** The HUD was copied to |tiles|. Call site: NMI_DoUpdates (nmi.c). */
void GameHook_HudUploaded(uint16 *tiles);

/** A tilemap was copied to |tiles|. Call site: NMI_UploadTilemap (nmi.c). */
void GameHook_TilemapUploaded(uint16 *tiles);

/** True when the item menu has a cell for each bottle. The answer behind kNewStyleInventory (hud.c). */
bool GameHook_BottlesApart(void);

/** The order of the cells: the player's own, or with single bottles the cartridge's, a bottle at the end of each row. (hud.c) */
uint8 *GameHook_InventoryOrder(void);

/** The player is about to change the order. Call site: Hud_ReorderItem (hud.c). */
void GameHook_KeepInventoryOrder(void);

/** Shovel and flute have a cell each beside single bottles: the value to draw in |cell|. (hud.c) */
uint8 GameHook_SplitCellValue(uint8 cell, uint8 value);

/** Link has come into a room through a door outside. Call site: Module07_0F_01 (dungeon.c). */
void GameHook_ShowDungeonCard(void);

#endif  // HANDHELD_MENUS_H
