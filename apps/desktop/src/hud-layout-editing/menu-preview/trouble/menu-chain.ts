/* @layer renderer-components @kind logic */
import type { HudLayout, HudPage } from '@rotp/hud';
import { FILES_ROOT, QUICK_ROOT } from '../menu-preview.constants';
import { pageTrail } from '../page-trail';
import { panelAt } from '../panel-at';
import { FILES_PAGES_KEY, FILES_SHELL_KEY, PAGES_KEY, SHELL_KEY, SHELL_LEVEL } from './menu-trouble.constants';
import type { MenuScreen } from './menu-trouble.type';

const pageScreens = (
  pages: readonly HudPage[], [at, ...deeper]: readonly number[], list: string, level: number,
): MenuScreen[] => {
  const page = at === undefined ? undefined : pages[at];
  if (!page) return [];
  const key = `${list}.${at}`;
  const inner = pageScreens(page.pages ?? [], deeper, `${key}.pages`, level + 1);
  return page.root ? [{ key: `${key}.root`, level, root: page.root }, ...inner] : inner;
};

const menuChain = ({ menu, quick, files }: HudLayout, key: string): readonly MenuScreen[] => {
  if (key.startsWith(QUICK_ROOT)) return quick ? [{ key, level: SHELL_LEVEL, root: quick.root }] : [];
  if (key.startsWith(FILES_ROOT)) {
    const shell = files && { key: FILES_SHELL_KEY, level: SHELL_LEVEL, root: files.shell };
    return shell ? [shell, ...pageScreens(files.pages, pageTrail(key), FILES_PAGES_KEY, 0)] : [];
  }
  if (!menu) return [];
  const panel = panelAt(menu, key);
  if (panel) return [{ key, level: SHELL_LEVEL, root: panel.root }];
  const shell = { key: SHELL_KEY, level: SHELL_LEVEL, root: menu.shell };
  return [shell, ...pageScreens(menu.pages, pageTrail(key), PAGES_KEY, 0)];
};

export { menuChain };
