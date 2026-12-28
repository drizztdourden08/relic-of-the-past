/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { isRecord } from '../validate-box';
import { menuRootAt } from './menu-root-at';
import { ownFieldsAt } from './own-fields-at';
import { MAX_PANELS } from './validate-menu.constants';
import type { HudPanel } from '../../types/hud-menu';
import type { FieldSite } from '../validate-fields';

const panelAt = (raw: unknown, { path, ctx }: FieldSite, known: Set<unknown>): HudPanel | null => {
  if (!isRecord(raw)) { ctx.issues.push({ path, message: ISSUE.shape('{ id, root }') }); return null; }
  if (known.has(raw.id)) ctx.issues.push({ path: `${path}.id`, message: ISSUE.usedTwice(String(raw.id)) });
  known.add(raw.id);
  const own = ownFieldsAt<Omit<HudPanel, 'root'>>(raw, 'panel', { path, ctx });
  const root = menuRootAt(raw.root, 'panel', { path: `${path}.root`, ctx });
  return own && root && { ...own, root };
};

const panelsAt = (raw: unknown, { path, ctx }: FieldSite): HudPanel[] => {
  if (!Array.isArray(raw)) { ctx.issues.push({ path, message: ISSUE.list() }); return []; }
  if (raw.length > MAX_PANELS) ctx.issues.push({ path, message: ISSUE.atMost(MAX_PANELS, raw.length) });
  const known = new Set<unknown>();
  return raw.flatMap((entry: unknown, i) => panelAt(entry, { path: `${path}[${i}]`, ctx }, known) ?? []);
};

export { panelsAt };
