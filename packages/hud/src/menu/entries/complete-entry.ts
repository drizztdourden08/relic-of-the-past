/* @layer shared-hud @kind logic */
import { VERSION_SOURCES } from '../../data/versions';
import { ENTRY_NUMBERS } from '../menu.constants';
import { ownPlace } from './own-place';
import { versionEntries } from './version-entries';
import type { HudList } from '../../types/hud-interact';
import type { HudMenuEntry } from '../menu-data.type';
import type { MenuGround } from '../moment.type';

const hasOwnCells = (entry: string, apart: boolean | undefined): boolean => (
  apart === true && VERSION_SOURCES[entry]?.only !== undefined
);

const completeEntry = (
  { from, apart }: HudList, entry: HudMenuEntry, index: number, { state: { picked, orders }, data }: MenuGround,
): HudMenuEntry => ({
  ...entry,
  numbers: {
    ...ENTRY_NUMBERS,
    has_amount: entry.numbers.amount === undefined ? 0 : 1,
    slot: from === 'slots' ? index + 1 : 0,
    versions: versionEntries(entry.id, data).filter(({ numbers }) => numbers.owned === 1).length,
    ...entry.numbers,
    has_pair: hasOwnCells(entry.id, apart) ? 0 : entry.numbers.has_pair ?? 0,
    index,
    custom_order: ownPlace(orders[from], entry.id, index),
    picked: picked?.list === from && picked.entry === entry.id ? 1 : 0,
    can_swap: picked?.moving === true && picked.list === from ? 1 : 0,
  },
});

export { completeEntry };
