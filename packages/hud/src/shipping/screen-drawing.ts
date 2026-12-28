/* @layer shared-hud @kind logic */
import { idsWithin } from '../engine/menu-pass/ids-within';
import { FIRST_PAGE, MENU_FRAME, MENU_PAGES, MENU_PANELS } from './shipping.constants';
import type { HudMenu, HudPage } from '../types/hud-menu';
import type { MenuScreen } from './screen-drawing.type';

const pageScreens = (pages: readonly HudPage[], list: string): MenuScreen[] => pages.flatMap(({ root, pages: inner }, at) => {
  const key = `${list}.${at}`;
  return [...(root ? [{ key: `${key}.root`, root }] : []), ...pageScreens(inner ?? [], `${key}.pages`)];
});

const screenDrawing = ({ shell, pages, panels = [] }: HudMenu, id: string | undefined): string => {
  if (id === undefined) return FIRST_PAGE;
  const screens = [
    { key: MENU_FRAME, root: shell }, ...pageScreens(pages, MENU_PAGES),
    ...panels.map(({ root }, at) => ({ key: `${MENU_PANELS}.${at}.root`, root })),
  ];
  return screens.find(({ root }) => idsWithin(root).has(id))?.key ?? FIRST_PAGE;
};

export { screenDrawing };
