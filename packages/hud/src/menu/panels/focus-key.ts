/* @layer shared-hud @kind logic */
import { pathKey } from '../pages/path-key';
import type { HudMenuState } from '../menu-state.type';
import { PANEL_KEY } from './panels.constants';

const focusKey = ({ path, panel: focused }: HudMenuState, panel: string | null = focused): string => (
  panel === null ? pathKey(path) : `${PANEL_KEY}${panel}`
);

export { focusKey };
