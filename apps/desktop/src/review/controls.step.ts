/* @layer renderer-app @kind logic */
import { defineReviewStep } from '@drizztdourden08/brock-react';
import type { AppReviewTour } from '@drizztdourden08/brock-react';
import { checkAddFromRail } from './controls-review/add-from-rail';
import { checkFullWidth } from './controls-review/check-full-width';
import { checkLayout } from './controls-review/check-layout';
import { checkNarrowLayout } from './controls-review/check-narrow-layout';
import { checkNarrowPanes } from './controls-review/check-narrow-panes';
import { ALL_TAB_IDS, CONTROLS_SELECTORS, CONTROLS_TABS } from './controls-review/controls-review.constants';
import { isCollapsed } from './controls-review/is-collapsed';
import { openControls } from './controls-review/open-controls';
import { openTab } from './controls-review/open-tab';
import { setBothFolds } from './controls-review/set-both-folds';
import { setFold } from './controls-review/set-fold';
import { withNarrowWindow } from './controls-review/with-narrow-window';

type LayoutCheck = (tour: AppReviewTour, name: string) => void;

const shootTabs = async (tour: AppReviewTour, prefix: string, ids: readonly string[], check: LayoutCheck = checkLayout): Promise<void> => {
  for (const tab of CONTROLS_TABS.filter(({ id }) => ids.includes(id))) {
    await openTab(tour, tab.label);
    const name = `${prefix}-${tab.id}`;
    check(tour, name);
    await tour.capture(name);
  }
};

const run = async (tour: AppReviewTour): Promise<void> => {
  const opened = await openControls(tour);
  tour.check('controls-opens', opened, 'Game > Controls opens', 'Game > Controls did not open');
  if (!opened) return;
  const folds = { start: isCollapsed(tour, 'start'), end: isCollapsed(tour, 'end') };

  await setBothFolds(tour, false);
  await shootTabs(tour, 'open', ALL_TAB_IDS);
  checkFullWidth(tour, 'open');

  await setBothFolds(tour, true);
  await shootTabs(tour, 'folded', ['vanilla', 'options']);
  checkFullWidth(tour, 'folded');

  await checkAddFromRail(tour);

  await withNarrowWindow(tour, async () => {
    await tour.waitFor(() => tour.find(CONTROLS_SELECTORS.paneTabs));
    await shootTabs(tour, 'narrow', ['vanilla', 'modern', 'options'], checkNarrowLayout);
    await checkNarrowPanes(tour);
  });
  await tour.waitFor(() => tour.find(CONTROLS_SELECTORS.panel('start')));

  await openTab(tour, CONTROLS_TABS[0].label);
  await setFold(tour, 'start', folds.start);
  await setFold(tour, 'end', folds.end);
};

export default defineReviewStep({ run });
