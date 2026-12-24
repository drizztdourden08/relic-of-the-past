/* @layer renderer-app @kind logic */
import type { AppReviewTour } from '@drizztdourden08/brock-react';
import { CONTROLS_SELECTORS, RECT_SLACK } from './controls-review.constants';
import { checkScrolls } from './check-scrolls';
import { rectOf } from './rect-of';

const isStacked = (rects: readonly (DOMRect | null)[]): boolean =>
  rects.every((rect, index) => {
    const above = rects[index - 1];
    return rect !== null && (!above || above.bottom <= rect.top + RECT_SLACK);
  });

const checkNarrowLayout = (tour: AppReviewTour, name: string): void => {
  const page = rectOf(tour, CONTROLS_SELECTORS.page);
  const main = rectOf(tour, CONTROLS_SELECTORS.main);
  const rows = [CONTROLS_SELECTORS.paneTabs, CONTROLS_SELECTORS.tabs, CONTROLS_SELECTORS.body].map((selector) => rectOf(tour, selector));
  const inside = page !== null && main !== null && main.left >= page.left - RECT_SLACK && main.right <= page.right + RECT_SLACK;
  tour.check(`${name}-no-overlap`, inside && isStacked(rows), `${name}: the pane tabs, the tab row and the bindings are stacked inside the page`, `${name}: the pane tabs, the tab row and the bindings overlap or leave the page`);

  const panels = (['start', 'end'] as const).filter((side) => tour.find(CONTROLS_SELECTORS.panel(side)) !== null);
  tour.check(`${name}-no-side-panel`, panels.length === 0, `${name}: no side panel takes room from the bindings`, `${name}: a side panel is still drawn (${panels.join(', ')})`);
  checkScrolls(tour, name);
};

export { checkNarrowLayout };
