/* @layer shared-hud @kind logic */
import { sortedList } from '../sorting';
import type { HudListName } from '../../types/hud-interact';
import type { HudMenuState } from '../menu-state.type';
import type { MenuGround } from '../moment.type';

const stepSort = (ground: MenuGround, name: string): HudMenuState => {
  const { state } = ground;
  const sorts = sortedList(ground, name)?.sorts ?? [];
  const from = name as HudListName;
  const at = Math.max(0, sorts.findIndex(({ id }) => id === state.sorts[from]));
  const next = sorts[(at + 1) % Math.max(1, sorts.length)];
  return next ? { ...state, sorts: { ...state.sorts, [from]: next.id } } : state;
};

export { stepSort };
