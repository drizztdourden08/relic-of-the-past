/* @layer shared-hud @kind logic */
import { pathKey } from './path-key';
import { settlePath } from './settle-path';
import { stepOf } from './step-of';
import type { HudMenuState } from '../menu-state.type';
import type { MenuGround } from '../moment.type';

const visit = (ground: MenuGround, wanted: readonly string[], by?: 1 | -1): HudMenuState => {
  const { menu, state, numbers } = ground;
  const path = settlePath(menu.pages, wanted, { visited: state.visited, numbers });
  const steps = path.map((id, depth) => [pathKey(path.slice(0, depth)), id] as const);
  const moved = pathKey(path) === pathKey(state.path)
    ? {} : { panels: [], panel: null, pageStep: by ?? stepOf(ground, path) };
  return { ...state, ...moved, path, visited: { ...state.visited, ...Object.fromEntries(steps) } };
};

export { visit };
