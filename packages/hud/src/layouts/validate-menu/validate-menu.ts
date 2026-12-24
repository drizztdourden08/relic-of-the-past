/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { isRecord } from '../validate-box';
import { menuRootAt } from './menu-root-at';
import { menuSite } from './menu-site';
import { ownFieldsAt } from './own-fields-at';
import { pagesAt } from './pages-at';
import { MENU_PATH } from './validate-menu.constants';
import type { HudMenu } from '../../types/hud-menu';
import type { Issues } from '../validate-box';

const validateMenu = (value: unknown, issues: Issues, seen: Set<string>): HudMenu | null => {
  if (!isRecord(value)) {
    issues.push({ path: MENU_PATH, message: ISSUE.shape('{ shell, pages, presses }') });
    return null;
  }
  const site = menuSite(MENU_PATH, issues, seen);
  const { ctx } = site;
  const own = ownFieldsAt<Omit<HudMenu, 'shell' | 'pages'>>(value, 'menu', site);
  const shell = menuRootAt(value.shell, 'menu', { path: `${MENU_PATH}.shell`, ctx });
  const pages = pagesAt(value.pages, { path: `${MENU_PATH}.pages`, ctx }, new Set());
  return own && shell && pages ? { ...own, shell, pages } : null;
};

export { validateMenu };
