/* @layer renderer-app @kind logic */
import type { AppReviewTour } from '@drizztdourden08/brock-react';
import { CONTROLS_SELECTORS } from './controls-review.constants';

const checkScrolls = (tour: AppReviewTour, name: string): void => {
  const body = tour.find(CONTROLS_SELECTORS.body);
  const scrolls = body !== null && getComputedStyle(body).overflowY === 'auto';
  tour.check(`${name}-scrolls`, scrolls, `${name}: the tab content scrolls in its own area`, `${name}: the tab content has no scroll area`);
};

export { checkScrolls };
