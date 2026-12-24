/* @layer renderer-components @kind logic */
import { pagePathsOf, valueAt, withLayoutValue } from '../layout-roots';
import { withoutPage } from './without-page';
import type { HudLayout } from '@rotp/hud';
import type { LayoutChange } from '../layout-roots';
import type { PagePlace } from './layout-screens.type';

const withKnownStart = (layout: HudLayout): HudLayout => {
  const start = layout.menu?.start;
  const isKnown = pagePathsOf(layout).some((path) => valueAt(layout, [...path, 'id']) === start);
  return start === undefined || isKnown ? layout : withLayoutValue(layout, ['menu', 'start'], undefined);
};

const removePage = (place: PagePlace): LayoutChange => (layout) => withKnownStart(withoutPage(layout, place));

export { removePage };
