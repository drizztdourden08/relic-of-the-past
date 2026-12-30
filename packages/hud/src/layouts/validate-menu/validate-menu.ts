/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { isRecord } from '../validate-box';
import { checkChoices } from './check-choices';
import { choicesIn } from './choices-in';
import { menuRootAt } from './menu-root-at';
import { menuSite } from './menu-site';
import { ownFieldsAt } from './own-fields-at';
import { pagesAt } from './pages-at';
import { panelsAt } from './panels-at';
import { FILES_PATH, MENU_PATH } from './validate-menu.constants';
import type { HudMenu } from '../../types/hud-menu';
import type { Issues } from '../validate-box';

const menuAt = (path: string) => (value: unknown, issues: Issues, seen: Set<string>): HudMenu | null => {
  if (!isRecord(value)) {
    issues.push({ path, message: ISSUE.shape('{ shell, pages, presses }') });
    return null;
  }
  const site = menuSite(path, issues, seen, choicesIn(value.choices));
  const { ctx } = site;
  const own = ownFieldsAt<Omit<HudMenu, 'shell' | 'pages' | 'panels'>>(value, 'menu', site);
  checkChoices(own?.choices ?? [], { path: `${path}.choices`, ctx });
  const shell = menuRootAt(value.shell, 'menu', { path: `${path}.shell`, ctx });
  const pages = pagesAt(value.pages, { path: `${path}.pages`, ctx }, new Set());
  const panels = value.panels === undefined ? null : panelsAt(value.panels, { path: `${path}.panels`, ctx });
  return own && shell && pages ? { ...own, shell, pages, ...(panels ? { panels } : {}) } : null;
};

const validateMenu = menuAt(MENU_PATH);

const validateFiles = menuAt(FILES_PATH);

export { validateFiles, validateMenu };
