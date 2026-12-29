/* @layer renderer-app @kind logic */
import type { HudContainer, HudLayout, HudMenu, HudPage } from '@rotp/hud';
import { alone } from './alone';
import { smallestHolder } from './smallest-holder';
import { withoutPresses } from './without-presses';
import { PAGE_ID } from '../MapRoute.constants';

const rootsOf = (pages: readonly HudPage[] = []): HudContainer[] => pages.flatMap(({ root, pages: below }) => (
  [...(root ? [root] : []), ...rootsOf(below)]
));

const mapMenu = ({ menu }: HudLayout): HudMenu | null => {
  const page = rootsOf(menu?.pages)
    .map((root) => smallestHolder(root, [
      (spec) => spec.type === 'map' && spec.view === 'floor', (spec) => spec.type === 'repeat' && spec.list?.from === 'map-floors',
    ]))
    .find((node) => node !== null);
  if (!page) return null;
  const root = alone({ ...page, children: page.children.map(withoutPresses) });
  const shell = alone({
    kind: 'container', id: 'map-shell', layout: 'grid', columns: ['fill'], rows: ['fill'], size: { w: 'fill', h: 'fill' },
    children: [{ kind: 'element', id: 'map-outlet', element: { type: 'page' }, size: { w: 'fill', h: 'fill' }, place: { column: 1, row: 1 } }],
  });
  return { shell: { ...shell, id: 'map-stage' }, pages: [{ id: PAGE_ID, title: '', root }], start: PAGE_ID, presses: [] };
};

export { mapMenu };
