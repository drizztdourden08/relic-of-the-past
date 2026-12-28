/* @layer shared-hud @kind logic */
import { pathKey } from './path-key';
import { settlePath } from './settle-path';
import type { HudMenuState } from '../menu-state.type';
import type { MenuGround } from '../moment.type';

const visit = ({ menu, state, numbers }: MenuGround, wanted: readonly string[]): HudMenuState => {
  const path = settlePath(menu.pages, wanted, { visited: state.visited, numbers });
  const steps = path.map((id, depth) => [pathKey(path.slice(0, depth)), id] as const);
  const closed = pathKey(path) === pathKey(state.path) ? {} : { panels: [], panel: null };
  return { ...state, ...closed, path, visited: { ...state.visited, ...Object.fromEntries(steps) } };
};

export { visit };
