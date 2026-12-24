/* @layer shared-hud @kind logic */
import { groundEntries } from './ground-entries';
import { refineEntries } from './refine-entries';
import { hintEntries } from '../presses/hint-entries';
import type { HudList } from '../../types/hud-interact';
import type { HudMenuEntry } from '../menu-data.type';
import type { MenuMoment } from '../moment.type';

const momentEntries = (list: HudList, moment: MenuMoment, level: number): HudMenuEntry[] => {
  if (list.from === 'hints') return refineEntries(list, hintEntries(moment), moment);
  const entries = groundEntries(list, moment, level);
  const { located } = moment;
  if (located?.list !== list.from) return entries;
  return entries.map((entry) => (
    entry.id === located.entry?.id ? { ...entry, numbers: { ...entry.numbers, focused: 1 } } : entry
  ));
};

export { momentEntries };
