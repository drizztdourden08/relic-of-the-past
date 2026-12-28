/* @layer shared-hud @kind logic */
import { siblingsAt } from './siblings-at';
import type { HudPage } from '../../types/hud-menu';
import type { MenuGround } from '../moment.type';

const tabsAt = (ground: MenuGround, level: number): HudPage[] => siblingsAt(ground, level).filter(({ tab }) => tab !== false);

export { tabsAt };
