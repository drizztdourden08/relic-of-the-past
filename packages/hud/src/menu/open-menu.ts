/* @layer shared-hud @kind logic */
import { groundOf } from './moment';
import { pathTo, visit } from './pages';
import { FRESH } from './open-menu.constants';
import type { OpenMenu } from './menu-engine.type';

const openMenu: OpenMenu = (menu, data, last) => {
  const kept = menu.remember === true ? last : null;
  const { sorts, orders } = last ?? FRESH;
  const state = kept ? { ...kept, open: true, picked: null, panels: [], panel: null, turned: 0 } : { ...FRESH, sorts, orders };
  const ground = groundOf({ menu, state, data });
  const start = menu.start === undefined ? null : pathTo(menu.pages, menu.start, ground.numbers);
  return visit(ground, state.path.length > 0 ? state.path : start ?? []);
};

export { openMenu };
