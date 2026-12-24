/* @layer renderer-components @kind logic */
import { pagesAt } from './pages-at';
import { withPages } from './with-pages';
import { withoutPage } from './without-page';
import type { LayoutChange } from '../layout-roots';
import type { PagePlace } from './layout-screens.type';

const liftPage = (place: PagePlace): LayoutChange => (layout) => {
  const page = pagesAt(layout, place.list)[place.index];
  const parent = place.list.slice(0, -1);
  const outer = parent.slice(0, -1);
  if (!page || outer.length < 2) return layout;
  const rest = withoutPage(layout, place);
  const pages = [...pagesAt(rest, outer)];
  pages.splice(Number(parent.at(-1)) + 1, 0, page);
  return withPages(rest, outer, pages);
};

export { liftPage };
