/* @layer shared-hud @kind logic */
import { shownPages } from './shown-pages';
import type { HudPage } from '../../types/hud-menu';

const pathTo = (
  pages: readonly HudPage[] | undefined, id: string, numbers: Readonly<Record<string, number>>,
): string[] | null => {
  const shown = shownPages(pages, numbers);
  if (shown.some((page) => page.id === id)) return [id];
  for (const page of shown) {
    const below = pathTo(page.pages, id, numbers);
    if (below) return [page.id, ...below];
  }
  return null;
};

export { pathTo };
