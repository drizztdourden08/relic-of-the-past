/* @layer renderer-hud @kind logic */
import type { HudMenu } from '@rotp/hud';
import { menuShowsElement } from './menu-shows-element';

const menuShowsSnapshot = (menu: HudMenu): boolean => menuShowsElement(menu, ({ type }) => type === 'snapshot');

export { menuShowsSnapshot };
