/* @layer shared-hud @kind logic */
import { isRecord } from '../validate-box';
import { menuRootAt } from './menu-root-at';
import { ownFieldsAt } from './own-fields-at';
import { MAX_PAGES, MAX_PAGE_LEVELS } from './validate-menu.constants';
import type { HudPage } from '../../types/hud-menu';
import type { FieldSite } from '../validate-fields';

type PageFields = Omit<HudPage, 'root' | 'pages'>;

const notePage = (id: unknown, { path, ctx: { issues } }: FieldSite, known: Set<string>): void => {
  if (typeof id !== 'string') return;
  if (known.has(id)) issues.push(`${path}.id: the page id '${id}' is used more than once`);
  known.add(id);
};

const pageAt = (raw: unknown, site: FieldSite, known: Set<string>, level: number): HudPage | null => {
  const { path, ctx } = site;
  if (!isRecord(raw)) { ctx.issues.push(`${path}: expected a page, { id, title, root }`); return null; }
  notePage(raw.id, site, known);
  const own = ownFieldsAt<PageFields>(raw, 'page', site);
  const root = raw.root === undefined ? null : menuRootAt(raw.root, 'page', { path: `${path}.root`, ctx });
  const pages = raw.pages === undefined ? null : pagesAt(raw.pages, { path: `${path}.pages`, ctx }, known, level + 1);
  if (raw.root === undefined && raw.pages === undefined) ctx.issues.push(`${path}: a page needs a root, or pages of its own`);
  return own && { ...own, ...(root ? { root } : {}), ...(pages ? { pages } : {}) };
};

const pagesAt = (raw: unknown, site: FieldSite, known: Set<string>, level = 1): HudPage[] | null => {
  const { path, ctx } = site;
  if (!Array.isArray(raw) || raw.length === 0) { ctx.issues.push(`${path}: expected at least one page`); return null; }
  if (level > MAX_PAGE_LEVELS) { ctx.issues.push(`${path}: pages go ${MAX_PAGE_LEVELS} levels deep at most`); return null; }
  if (known.size + raw.length > MAX_PAGES) { ctx.issues.push(`${path}: a menu has ${MAX_PAGES} pages at most`); return null; }
  return raw.flatMap((entry: unknown, i) => {
    const page = pageAt(entry, { path: `${path}[${i}]`, ctx }, known, level);
    return page ? [page] : [];
  });
};

export { pagesAt };
