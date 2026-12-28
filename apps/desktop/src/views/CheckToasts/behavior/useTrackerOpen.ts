/* @layer renderer-components @kind hook */
import { useWidgetLayoutStore } from '@drizztdourden08/brock-react';
import { useTrackerPresenceStore } from '@app/stores/tracker-presence-store';
import { CHECKS_PREF_KEY } from '@app/views/ChecksWidget/ChecksWidget.constants';

const useTrackerOpen = (): boolean => {
  const open = useTrackerPresenceStore((state) => state.open);
  const popped = useWidgetLayoutStore((state) => state.layout.popped.some(({ id }) => id === CHECKS_PREF_KEY));
  return open || popped;
};

export { useTrackerOpen };
