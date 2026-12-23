/* @layer renderer-components @kind logic */
import { bagsOf, swapped } from '../field-values';
import { pagePathsOf, valueAt, withLayoutValue } from '../layout-roots';
import { blankPage } from './blank-page';
import type { HudLayout } from '@rotp/hud';
import type { FieldBag } from '../field-values';
import type { LayoutChange, RootPath } from '../layout-roots';
import type { PagePlace } from './layout-screens.type';

const pagesAt = (layout: HudLayout, list: RootPath): readonly FieldBag[] => bagsOf(valueAt(layout, list));

const withPages = (layout: HudLayout, list: RootPath, pages: readonly FieldBag[]): HudLayout =>
  withLayoutValue(layout, list, pages.length === 0 && list.length > 2 ? undefined : pages);

const without = (layout: HudLayout, { list, index }: PagePlace): HudLayout =>
  withPages(layout, list, pagesAt(layout, list).filter((_page, at) => at !== index));

const withKnownStart = (layout: HudLayout): HudLayout => {
  const start = layout.menu?.start;
  const isKnown = pagePathsOf(layout).some((path) => valueAt(layout, [...path, 'id']) === start);
  return start === undefined || isKnown ? layout : withLayoutValue(layout, ['menu', 'start'], undefined);
};

const addPage = (list: RootPath, title: string): LayoutChange => (layout) =>
  withPages(layout, list, [...pagesAt(layout, list), blankPage(layout, title)]);

const removePage = (place: PagePlace): LayoutChange => (layout) => withKnownStart(without(layout, place));

const movePage = ({ list, index }: PagePlace, to: number): LayoutChange => (layout) =>
  withPages(layout, list, swapped(pagesAt(layout, list), index, to));

const nestPage = (place: PagePlace): LayoutChange => (layout) => {
  const page = pagesAt(layout, place.list)[place.index];
  if (!page || place.index === 0) return layout;
  const inner = [...place.list, place.index - 1, 'pages'];
  return withPages(without(layout, place), inner, [...pagesAt(layout, inner), page]);
};

const liftPage = (place: PagePlace): LayoutChange => (layout) => {
  const page = pagesAt(layout, place.list)[place.index];
  const parent = place.list.slice(0, -1);
  const outer = parent.slice(0, -1);
  if (!page || outer.length < 2) return layout;
  const rest = without(layout, place);
  const pages = [...pagesAt(rest, outer)];
  pages.splice(Number(parent.at(-1)) + 1, 0, page);
  return withPages(rest, outer, pages);
};

export { addPage, liftPage, movePage, nestPage, removePage };
