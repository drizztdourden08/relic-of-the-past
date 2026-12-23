/* @layer renderer-hud @kind logic */
import { useLocationNotificationStore } from '../../stores/location-notification-store';
import { TRANSITION_DISMISS_MS } from '../hooks.constants';
import { bannerStayMs } from './banner-stay-ms';
import type { LocationTracker } from './location-tracker.type';

const showTransitionName = (tracker: LocationTracker, entrance: string): void => {
  useLocationNotificationStore.getState().setTransition(entrance);

  if (tracker.transitionTimer) clearTimeout(tracker.transitionTimer);
  tracker.transitionTimer = setTimeout(() => {
    useLocationNotificationStore.getState().clearTransition();
  }, bannerStayMs(TRANSITION_DISMISS_MS));
};

export { showTransitionName };
