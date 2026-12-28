/* @layer shared-hud @kind logic */
import { listsOf } from './lists-of';
import type { HudList } from '../../types/hud-interact';
import type { MenuGround } from '../moment.type';

const openLists = ({ menu, chain }: Pick<MenuGround, 'chain' | 'menu'>): HudList[] => (
  [...chain.flatMap(({ root }) => (root ? [root] : [])).reverse(), menu.shell].flatMap(listsOf)
);

export { openLists };
