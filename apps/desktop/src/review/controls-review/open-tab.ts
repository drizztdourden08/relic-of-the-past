/* @layer renderer-app @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { AppReviewTour } from '@drizztdourden08/brock-react';
import { CONTROLS_SELECTORS } from './controls-review.constants';
import { findNamed } from './find-named';

const openTab = async (tour: AppReviewTour, label: Text): Promise<void> => {
  const tab = findNamed(tour, CONTROLS_SELECTORS.tab, label);
  if (tab) tour.click(tab);
  await tour.settle();
};

export { openTab };
