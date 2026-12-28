/* @layer shared-hud @kind logic */
import type { HudMenuState, HudMenuTarget } from '../menu-state.type';
import type { MenuMoment } from '../moment.type';
import { focusKey } from './focus-key';
import { takesFocus } from './takes-focus';

const targetOf = (located: MenuMoment['located']): HudMenuTarget | null => {
  if (!located?.entry) return null;
  const list = located.entry.list ?? located.list;
  return list ? { list, entry: located.entry.id } : null;
};

const openPanel = ({ menu: { panels = [] }, state, located }: MenuMoment, id: string): HudMenuState => {
  const panel = panels.find((one) => one.id === id);
  if (!panel) return state;
  const on = targetOf(located);
  const { [focusKey(state, id)]: _seen, ...others } = state.focus;
  return {
    ...state,
    focus: panel.at ? others : state.focus,
    panels: [...state.panels.filter((one) => one.id !== id), { id, on, at: located?.address ?? null }],
    panel: takesFocus(panel) ? id : state.panel,
  };
};

export { openPanel };
