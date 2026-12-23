/* @layer shared-hud @kind logic */
import { groundEntries } from '../entries';
import { groundOf, scopeAt } from '../moment';
import type { LocatedNode, MenuMoment } from '../moment.type';
import type { HudMenuEntry } from '../menu-data.type';
import type { HudMenuState, HudQuickState } from '../menu-state.type';
import type { HudQuickSource } from '../menu-view.type';

interface QuickMoment { entries: HudMenuEntry[]; held: HudMenuEntry | null; moment: MenuMoment }

const QUICK_STATE: HudMenuState = { open: true, path: [], focus: {}, visited: {}, picked: null, sorts: {} };

const quickMoment = (state: HudQuickState | null, { quick, data, words }: HudQuickSource): QuickMoment => {
  const { list, root } = quick;
  const ground = groundOf({ menu: { shell: root, pages: [], presses: [] }, state: QUICK_STATE, data, words });
  const entries = groundEntries(list, ground, 0);
  const held = entries.find(({ id }) => id === state?.entry)
    ?? entries.find(({ numbers }) => numbers.owned !== 0) ?? entries[0] ?? null;
  const located: LocatedNode | null = held && {
    address: null, node: root, level: 0, list: list.from, entry: held, numbers: held.numbers,
  };
  return { entries, held, moment: { ...ground, located, scope: scopeAt(ground, located) } };
};

export { quickMoment };
