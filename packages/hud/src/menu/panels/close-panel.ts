/* @layer shared-hud @kind logic */
import type { HudMenuState } from '../menu-state.type';
import type { MenuGround } from '../moment.type';
import { takesFocus } from './takes-focus';

const closePanel = ({ menu: { panels = [] }, state }: MenuGround, asked?: string): HudMenuState => {
  const id = asked ?? state.panel;
  const left = state.panels.filter((one) => one.id !== id);
  if (state.panel !== id) return { ...state, panels: left };
  const next = [...left].reverse().find((one) => panels.some((panel) => panel.id === one.id && takesFocus(panel)));
  return { ...state, panels: left, panel: next?.id ?? null };
};

export { closePanel };
