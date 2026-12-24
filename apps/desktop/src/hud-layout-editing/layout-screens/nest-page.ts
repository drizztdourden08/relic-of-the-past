/* @layer renderer-components @kind logic */
import { pagesAt } from './pages-at';
import { withPages } from './with-pages';
import { withoutPage } from './without-page';
import type { LayoutChange } from '../layout-roots';
import type { PagePlace } from './layout-screens.type';

const nestPage = (place: PagePlace): LayoutChange => (layout) => {
  const page = pagesAt(layout, place.list)[place.index];
  if (!page || place.index === 0) return layout;
  const inner = [...place.list, place.index - 1, 'pages'];
  return withPages(withoutPage(layout, place), inner, [...pagesAt(layout, inner), page]);
};

export { nestPage };
