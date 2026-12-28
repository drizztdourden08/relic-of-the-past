/* @layer shared-hud @kind logic */
import type { HudMenuState } from '../menu-state.type';
import type { MenuMoment } from '../moment.type';
import { focusKey } from './focus-key';
import { takesFocus } from './takes-focus';

const openPanel = ({ menu: { panels = [] }, state, located }: MenuMoment, id: string): HudMenuState => {
  const panel = panels.find((one) => one.id === id);
  if (!panel) return state;
  const list = located?.entry?.list ?? located?.list;
  const on = located?.entry && list ? { list, entry: located.entry.id } : null;
  const { [focusKey(state, id)]: _seen, ...others } = state.focus;
  return {
    ...state,
    focus: panel.at ? others : state.focus,
    panels: [...state.panels.filter((one) => one.id !== id), { id, on, at: located?.address ?? null }],
    panel: takesFocus(panel) ? id : state.panel,
  };
};

export { openPanel };
