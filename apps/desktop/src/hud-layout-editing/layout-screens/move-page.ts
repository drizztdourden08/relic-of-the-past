/* @layer renderer-components @kind logic */
import { swapped } from '../field-values';
import { pagesAt } from './pages-at';
import { withPages } from './with-pages';
import type { LayoutChange } from '../layout-roots';
import type { PagePlace } from './layout-screens.type';

const movePage = ({ list, index }: PagePlace, to: number): LayoutChange => (layout) =>
  withPages(layout, list, swapped(pagesAt(layout, list), index, to));

export { movePage };
