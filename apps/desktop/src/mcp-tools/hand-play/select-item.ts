/* @layer renderer-app @kind logic */
import { devGates, devMemory, devTeleport, TELEPORT_CODE } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { closeItemMenu } from './close-item-menu';
import { ITEM_Y_RAM } from './ground-items.constants';
import type { ItemPick, Pad } from './hand-play.type';
import { itemMenuState } from './item-menu-state';
import { APP_MENU_ON, MENU_MAX_MOVES, MENU_MISSED, MENU_NEEDS_PLAY, MENU_STUCK } from './item-menu.constants';
import { menuPad } from './menu-pad';
import { ownsItem } from './owns-item';

const isSelected = (core: DevCore, slot: number): boolean => devMemory.read(core, 'ram', ITEM_Y_RAM) === slot;

const refusalOf = (core: DevCore, pick: ItemPick): string | null => {
  if (devGates.appMenu(core)) return APP_MENU_ON;
  if (!ownsItem(core, pick)) return `Link does not have the ${pick.item}, so the item menu was not opened`;
  if (itemMenuState.isUp(core)) return MENU_NEEDS_PLAY;
  if (isSelected(core, pick.slot)) return null;
  return devTeleport.playState(core).code === TELEPORT_CODE.ok ? null : MENU_NEEDS_PLAY;
};

const moveCursor = async (core: DevCore, pad: Pad, slot: number): Promise<boolean> => {
  const takesInput = (): boolean => itemMenuState.takesInput(core);
  await menuPad.tap(pad, 'Start');
  for (let moves = 0; moves < MENU_MAX_MOVES; moves++) {
    if (!(await menuPad.waitFor(pad, takesInput))) return false;
    if (isSelected(core, slot)) return true;
    await menuPad.tap(pad, 'Right');
  }
  return isSelected(core, slot);
};

const selectItem = async (core: DevCore, pad: Pad, pick: ItemPick): Promise<string | null> => {
  const refusal = refusalOf(core, pick);
  if (refusal !== null || isSelected(core, pick.slot)) return refusal;
  const found = await moveCursor(core, pad, pick.slot);
  if (!(await closeItemMenu(core, pad))) return MENU_STUCK;
  return found ? null : MENU_MISSED;
};

export { selectItem };
