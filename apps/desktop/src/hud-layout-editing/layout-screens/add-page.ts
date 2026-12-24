/* @layer renderer-components @kind logic */
import { blankPage } from './blank-page';
import { pagesAt } from './pages-at';
import { withPages } from './with-pages';
import type { LayoutChange, RootPath } from '../layout-roots';

const addPage = (list: RootPath, title: string): LayoutChange => (layout) =>
  withPages(layout, list, [...pagesAt(layout, list), blankPage(layout, title)]);

export { addPage };
