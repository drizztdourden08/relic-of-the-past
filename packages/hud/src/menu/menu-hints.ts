/* @layer shared-hud @kind logic */
import { momentOf } from './moment';
import { hintEntries } from './presses';
import type { MenuHints } from './menu-engine.type';

const menuHints: MenuHints = (state, source) => hintEntries(momentOf(state, source));

export { menuHints };
