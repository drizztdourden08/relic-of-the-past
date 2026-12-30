/* @layer renderer-app @kind logic */
import { devGates, devMemory, TELEPORT_CODE } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { closeItemMenu } from './close-item-menu';
import { ITEM_SLOTS, ITEM_Y_RAM } from './ground-items.constants';
import type { ItemPick, Pad } from './hand-play.type';
import { itemMenuState } from './item-menu-state';
import {
  MENU_MAX_MOVES, MENU_MISSED, MENU_NEEDS_PLAY, MENU_STUCK, MENU_TIMED_OUT, SWAP_BUTTON,
} from './item-menu.constants';
import { menuGrid } from './menu-grid';
import { menuPad } from './menu-pad';
import { nextMenuButton } from './menu-path';
import { openReport } from './open-report';
import { ownsItem } from './owns-item';
import { pickOnHud } from './pick-on-hud';
import { showsItem } from './shows-item';

const selectedSlot = (core: DevCore): number => devMemory.read(core, 'ram', ITEM_Y_RAM);

const isSelected = (core: DevCore, pick: ItemPick): boolean =>
  selectedSlot(core) === pick.slot && (pick.slot === ITEM_SLOTS.bottle || showsItem(core, pick));

const nextButton = (core: DevCore, slot: number): string => (
  selectedSlot(core) === slot ? SWAP_BUTTON : nextMenuButton(menuGrid(core), selectedSlot(core), slot)
);

const refusalOf = (core: DevCore, pick: ItemPick): string | null => {
  if (openReport(core).code !== TELEPORT_CODE.ok) return MENU_NEEDS_PLAY;
  if (!ownsItem(core, pick)) return `Link does not have the ${pick.item}, so nothing was pressed`;
  return null;
};

const moveCursor = async (core: DevCore, pad: Pad, pick: ItemPick): Promise<boolean> => {
  const takesInput = (): boolean => itemMenuState.takesInput(core);
  await menuPad.tap(pad, 'Start');
  for (let moves = 0; moves < MENU_MAX_MOVES && !pad.isOutOfTime(); moves++) {
    if (!(await menuPad.waitFor(pad, takesInput))) return false;
    if (isSelected(core, pick)) return true;
    await menuPad.tap(pad, nextButton(core, pick.slot));
  }
  return isSelected(core, pick);
};

const selectItem = async (core: DevCore, pad: Pad, pick: ItemPick): Promise<string | null> => {
  const refusal = refusalOf(core, pick);
  if (refusal !== null) return refusal;
  if (devGates.appMenu(core)) return pickOnHud(core, pad, pick);
  if (isSelected(core, pick)) return null;
  const found = await moveCursor(core, pad, pick);
  if (!(await closeItemMenu(core, pad))) return MENU_STUCK;
  if (found) return null;
  return pad.isOutOfTime() ? MENU_TIMED_OUT : MENU_MISSED;
};

export { selectItem };
