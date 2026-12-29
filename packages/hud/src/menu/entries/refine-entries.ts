/* @layer shared-hud @kind logic */
import { MAX_REPEAT_COUNT } from '../../data/expand-limits.constants';
import { resolveValue } from '../../data/resolve-value';
import { holds } from '../holds';
import { chosenSort } from '../sorting';
import { completeEntry } from './complete-entry';
import { ownPlace } from './own-place';
import type { HudList } from '../../types/hud-interact';
import type { HudMenuEntry } from '../menu-data.type';
import type { MenuGround } from '../moment.type';

const chosen = (entries: readonly HudMenuEntry[], only: readonly string[] | undefined): readonly HudMenuEntry[] => (
  only ? only.flatMap((id) => entries.filter((entry) => entry.id === id)) : entries
);

const sorted = (list: HudList, entries: HudMenuEntry[], { state, numbers }: MenuGround): HudMenuEntry[] => {
  const sort = chosenSort(list, state);
  if (!sort) return entries;
  return entries
    .map((entry) => ({
      entry, rank: resolveValue({ from: 'data', expr: sort.by }, { ...numbers, ...entry.numbers }),
    }))
    .sort((a, b) => a.rank - b.rank)
    .map(({ entry }) => entry);
};

const refineEntries = (list: HudList, source: readonly HudMenuEntry[], ground: MenuGround): HudMenuEntry[] => {
  const listed = source.filter(({ apart }) => !apart || list.apart === true);
  const ids = listed.map(({ id }) => id);
  const complete = listed.map((entry, index) => {
    const { numbers, ...rest } = completeEntry(list, entry, index, ground);
    return { ...rest, numbers: { ...numbers, custom_order: ownPlace(ground.state.orders[list.from], ids, index) } };
  });
  const count = complete.length;
  const kept = chosen(complete, list.only)
    .map((entry) => ({ ...entry, numbers: { ...entry.numbers, count } }))
    .filter((entry) => holds(list.where, { ...ground.numbers, ...entry.numbers }));
  const shown = sorted(list, kept, ground).slice(0, Math.min(list.max ?? MAX_REPEAT_COUNT, MAX_REPEAT_COUNT));
  return shown.map((entry, index) => ({ ...entry, numbers: { ...entry.numbers, index, count: shown.length } }));
};

export { refineEntries };
