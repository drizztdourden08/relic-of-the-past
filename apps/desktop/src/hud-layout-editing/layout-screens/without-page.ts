/* @layer renderer-components @kind logic */
import { pagesAt } from './pages-at';
import { withPages } from './with-pages';
import type { HudLayout } from '@rotp/hud';
import type { PagePlace } from './layout-screens.type';

const withoutPage = (layout: HudLayout, { list, index }: PagePlace): HudLayout =>
  withPages(layout, list, pagesAt(layout, list).filter((_page, at) => at !== index));

export { withoutPage };
