/* @layer shared-hud @kind logic */
import { momentEntries } from './entries';
import { momentOf } from './moment';
import type { MenuEntries } from './menu-engine.type';

const menuEntries: MenuEntries = (list, state, source) => momentEntries(list, momentOf(state, source), 0);

export { menuEntries };
