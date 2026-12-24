/* @layer renderer-components @kind logic */
import { layoutMenu, menuScope, openMenu } from '@rotp/hud';
import type { HudMenu, HudMenuLayoutInput } from '@rotp/hud';
import { pageIdAt } from './page-id-at';
import { pageTrail } from './page-trail';
import { showPages } from './show-pages';
import type { MenuShot } from './menu-preview.type';

const shootMenu = (menu: HudMenu, rootKey: string, input: HudMenuLayoutInput): MenuShot => {
  const trail = pageTrail(rootKey);
  const opened: HudMenu = {
    ...menu, pages: showPages(menu.pages, trail), start: pageIdAt(menu.pages, trail) ?? menu.start,
  };
  const state = openMenu(opened, input.data);
  const { placed, view } = layoutMenu(opened, state, input);
  return { placed, focus: view.focused, numbers: { ...menuScope(state, view).numbers }, veil: menu.veil };
};

export { shootMenu };
