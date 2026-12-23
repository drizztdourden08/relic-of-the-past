/* @layer shared-hud @kind logic */
import { shownPages } from './shown-pages';
import type { HudPage } from '../../types/hud-menu';
import type { MenuGround } from '../moment.type';

const siblingsAt = ({ menu, chain, numbers }: MenuGround, level: number): HudPage[] => (
  shownPages(level === 0 ? menu.pages : chain[level - 1]?.pages, numbers)
);

export { siblingsAt };
