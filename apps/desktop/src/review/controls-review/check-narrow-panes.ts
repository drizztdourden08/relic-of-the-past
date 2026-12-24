/* @layer renderer-app @kind logic */
import type { AppReviewTour } from '@drizztdourden08/brock-react';
import { CONTROLS_SELECTORS, NARROW_PANES } from './controls-review.constants';

const shownPanes = (tour: AppReviewTour): string =>
  NARROW_PANES.filter((pane) => tour.find(CONTROLS_SELECTORS.pane(pane)) !== null).join(', ');

const checkNarrowPanes = async (tour: AppReviewTour): Promise<void> => {
  const count = tour.findAll(CONTROLS_SELECTORS.paneTab).length;
  tour.check('narrow-pane-tabs', count === NARROW_PANES.length, 'the narrow page has one tab for each pane', `the narrow page has ${count} pane tabs, not ${NARROW_PANES.length}`);

  for (const [index, pane] of NARROW_PANES.entries()) {
    const tab = tour.findAll(CONTROLS_SELECTORS.paneTab)[index];
    if (tab) tour.click(tab);
    await tour.settle();
    const shown = shownPanes(tour);
    tour.check(`narrow-pane-${pane}`, shown === pane, `its tab shows the ${pane} pane alone`, `the tab of the ${pane} pane shows: ${shown || 'nothing'}`);
    await tour.capture(`narrow-pane-${pane}`);
  }
};

export { checkNarrowPanes };
