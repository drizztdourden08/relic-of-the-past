/* @layer shared-hud @kind logic */
import { listsWithin } from './lists-within';
import type { HudListName } from '../../types/hud-interact';
import type { HudContainer } from '../../types/hud-node';
import type { HudPage } from '../../types/hud-menu';
import type { HudMenuState } from '../menu-state.type';
import type { MenuGround } from '../moment.type';

const rootsWithin = (pages: readonly HudPage[]): HudContainer[] => (
  pages.flatMap(({ root, pages: below }) => [...(root ? [root] : []), ...rootsWithin(below ?? [])])
);

const stepSort = ({ menu, chain, state }: MenuGround, name: string): HudMenuState => {
  const open = chain.flatMap(({ root }) => (root ? [root] : [])).reverse();
  const sorted = [...open, menu.shell, ...rootsWithin(menu.pages)]
    .flatMap(listsWithin)
    .find(({ from, sorts }) => from === name && sorts !== undefined && sorts.length > 0);
  const sorts = sorted?.sorts ?? [];
  const from = name as HudListName;
  const at = Math.max(0, sorts.findIndex(({ id }) => id === state.sorts[from]));
  const next = sorts[(at + 1) % Math.max(1, sorts.length)];
  return next ? { ...state, sorts: { ...state.sorts, [from]: next.id } } : state;
};

export { stepSort };
