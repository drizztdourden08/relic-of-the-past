/* @layer shared-hud @kind logic */
import { pathKey } from './path-key';
import { shownPages } from './shown-pages';
import type { HudPage } from '../../types/hud-menu';
import type { HudMenuState } from '../menu-state.type';

interface Landing { visited: HudMenuState['visited']; numbers: Readonly<Record<string, number>> }

const settlePath = (
  pages: readonly HudPage[] | undefined, wanted: readonly string[], landing: Landing, above: readonly string[] = [],
): string[] => {
  const shown = shownPages(pages, landing.numbers);
  const last = landing.visited[pathKey(above)];
  const page = shown.find(({ id }) => id === wanted[0]) ?? shown.find(({ id }) => id === last) ?? shown[0];
  if (!page) return [...above];
  const rest = page.id === wanted[0] ? wanted.slice(1) : [];
  return settlePath(page.pages, rest, landing, [...above, page.id]);
};

export { settlePath };
