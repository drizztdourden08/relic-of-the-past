/* @layer shared-hud @kind logic */
import { groundOf, scopeAt } from '../moment';
import type { LocatedNode } from '../moment.type';
import type { HudMenuState, HudQuickState } from '../menu-state.type';
import type { HudQuickSource } from '../menu-view.type';
import { findQuickEntry } from './find-quick-entry';
import { quickEntries } from './quick-entries';
import type { QuickMoment } from './quick.type';

const QUICK_STATE: HudMenuState = { open: true, path: [], focus: {}, visited: {}, picked: null, sorts: {} };

const quickMoment = (state: HudQuickState | null, { quick, data, words }: HudQuickSource): QuickMoment => {
  const { root } = quick;
  const ground = groundOf({ menu: { shell: root, pages: [], presses: [] }, state: QUICK_STATE, data, words });
  const entries = quickEntries(quick, ground);
  const held = findQuickEntry(entries, state)
    ?? entries.find(({ entry }) => entry.numbers.owned !== 0) ?? entries[0] ?? null;
  const located: LocatedNode | null = held && {
    address: null, node: root, level: 0, list: held.list, entry: held.entry, numbers: held.entry.numbers,
  };
  return { entries, held, moment: { ...ground, located, scope: scopeAt(ground, located) } };
};

export { quickMoment };
