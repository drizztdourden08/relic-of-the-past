/* @layer renderer-components @kind logic */
import { framedNodeOf, isFrameId } from './layout-roots';
import { siteOf } from './node-edits';
import type { HudLayout } from '@rotp/hud';

const openedId = ({ screen }: HudLayout): string => {
  const opened = framedNodeOf(screen);
  return opened.kind === 'container' ? opened.id : screen.id;
};

const insertSite = (doc: HudLayout, selectedId: string | null): { parentId: string; at?: number } => {
  const fallback = { parentId: openedId(doc) };
  if (!selectedId) return fallback;
  const site = siteOf(doc, selectedId);
  if (!site) return fallback;
  if (site.node.kind === 'container') return { parentId: site.node.id };
  return site.parent && !isFrameId(site.parent.id) ? { parentId: site.parent.id, at: site.index + 1 } : fallback;
};

export { insertSite };
