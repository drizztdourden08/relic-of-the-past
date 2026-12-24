/* @layer shared-hud @kind logic */
import { groundOf } from './moment';
import { pathTo, visit } from './pages';
import type { OpenMenu } from './menu-engine.type';
import type { HudMenuState } from './menu-state.type';

const FRESH: HudMenuState = { open: true, path: [], focus: {}, visited: {}, picked: null, sorts: {} };

const openMenu: OpenMenu = (menu, data, last) => {
  const kept = menu.remember === true ? last : null;
  const state = kept ? { ...kept, open: true, picked: null } : { ...FRESH, sorts: last?.sorts ?? {} };
  const ground = groundOf({ menu, state, data });
  const start = menu.start === undefined ? null : pathTo(menu.pages, menu.start, ground.numbers);
  return visit(ground, state.path.length > 0 ? state.path : start ?? []);
};

export { openMenu };
