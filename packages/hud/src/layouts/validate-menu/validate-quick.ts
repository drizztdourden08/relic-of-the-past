/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { isRecord } from '../validate-box';
import { menuRootAt } from './menu-root-at';
import { menuSite } from './menu-site';
import { ownFieldsAt } from './own-fields-at';
import type { HudQuickMenu } from '../../types/hud-menu';
import type { Issues } from '../validate-box';

const PATH = 'layout.quick';

const validateQuick = (value: unknown, issues: Issues, seen: Set<string>): HudQuickMenu | null => {
  if (!isRecord(value)) {
    issues.push({ path: PATH, message: ISSUE.shape('{ list, root, onRelease, game }') });
    return null;
  }
  const site = menuSite(PATH, issues, seen);
  const own = ownFieldsAt<Omit<HudQuickMenu, 'root'>>(value, 'quick', site);
  const root = menuRootAt(value.root, 'quick', { path: `${PATH}.root`, ctx: site.ctx });
  return own && root ? { ...own, root } : null;
};

export { validateQuick };
