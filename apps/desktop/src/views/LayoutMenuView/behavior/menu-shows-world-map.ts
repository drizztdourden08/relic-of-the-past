/* @layer renderer-hud @kind logic */
import type { HudMenu } from '@rotp/hud';
import { menuShowsElement } from './menu-shows-element';

const menuShowsWorldMap = (menu: HudMenu): boolean =>
  menuShowsElement(menu, (element) => element.type === 'map' && element.view === 'world');

export { menuShowsWorldMap };
