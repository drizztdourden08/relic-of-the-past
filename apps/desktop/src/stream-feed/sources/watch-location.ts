/* @layer renderer-lib @kind logic */
import { useLocationNotificationStore } from '@app/stores/location-notification-store';
import { LOCATION_SHOWN_MS } from '../stream-feed.constants';
import type { Watch } from '../stream-feed.type';

const watchLocation: Watch = (listener) => {
  const state: { timer: ReturnType<typeof setTimeout> | null } = { timer: null };
  const clear = (): void => {
    if (state.timer !== null) clearTimeout(state.timer);
    state.timer = null;
  };
  const stop = useLocationNotificationStore.subscribe(() => {
    clear();
    state.timer = setTimeout(listener, LOCATION_SHOWN_MS);
    listener();
  });
  return () => {
    stop();
    clear();
  };
};

export { watchLocation };
