/* @layer shared-hud @kind logic */
import type { HudMenuState } from '../menu-state.type';
import type { MenuMoment } from '../moment.type';
import { shownPanels } from './shown-panels';
import { takesFocus } from './takes-focus';

const stepPanel = (moment: MenuMoment, by: 1 | -1): HudMenuState => {
  const { state } = moment;
  const places = [null, ...shownPanels(moment).filter(takesFocus).map(({ id }) => id)];
  const at = Math.max(0, places.indexOf(state.panel));
  return { ...state, panel: places[(at + by + places.length) % places.length] ?? null };
};

export { stepPanel };
