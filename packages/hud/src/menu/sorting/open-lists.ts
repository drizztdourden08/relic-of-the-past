/* @layer shared-hud @kind logic */
import { listsOf } from './lists-of';
import type { HudList } from '../../types/hud-interact';
import type { MenuGround } from '../moment.type';

const openLists = ({ menu, chain, panel }: Pick<MenuGround, 'chain' | 'menu' | 'panel'>): HudList[] => [
  ...(panel ? [panel.root] : []), ...chain.flatMap(({ root }) => (root ? [root] : [])).reverse(), menu.shell,
].flatMap(listsOf);

export { openLists };
