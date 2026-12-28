/* @layer shared-hud @kind logic */
import { holds } from '../holds';
import type { HudPanel } from '../../types/hud-menu';
import type { MenuMoment } from '../moment.type';

const shownPanels = ({ menu: { panels = [] }, state, scope: { numbers } }: MenuMoment): HudPanel[] => {
  const orderOf = ({ id }: HudPanel): number => state.panels.findIndex((one) => one.id === id);
  return panels
    .filter((panel) => orderOf(panel) >= 0 || (panel.when !== undefined && holds(panel.when, numbers)))
    .sort((a, b) => orderOf(a) - orderOf(b));
};

export { shownPanels };
