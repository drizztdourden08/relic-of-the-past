/* @layer shared-hud @kind logic */
import { ENTRY_NUMBERS } from '../menu.constants';
import { ownPlace } from './own-place';
import type { HudList } from '../../types/hud-interact';
import type { HudMenuEntry } from '../menu-data.type';
import type { MenuGround } from '../moment.type';

const completeEntry = (
  { from }: HudList, entry: HudMenuEntry, index: number, { state: { picked, orders } }: MenuGround,
): HudMenuEntry => ({
  ...entry,
  numbers: {
    ...ENTRY_NUMBERS,
    has_amount: entry.numbers.amount === undefined ? 0 : 1,
    slot: from === 'slots' ? index + 1 : 0,
    ...entry.numbers,
    index,
    custom_order: ownPlace(orders[from], entry.id, index),
    picked: picked?.list === from && picked.entry === entry.id ? 1 : 0,
  },
});

export { completeEntry };
