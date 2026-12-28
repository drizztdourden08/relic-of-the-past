/* @layer renderer-components @kind hook */
import { useState } from 'react';
import { routeById } from '@rotp/stream-views';
import type { RouteId } from '@rotp/stream-views';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { useStreamViewsStore } from '@app/stores/stream-views-store';
import { FIRST_ROUTE } from '../StreamViews.constants';
import { phaseOf } from './phase-of';
import type { StreamViewsModel } from '../StreamViews.type';

const useStreamViews = (): StreamViewsModel => {
  const { settings, status, toggle, retry, newKey, change, changeRoute } = useStreamViewsStore();
  const streamer = useHudSettingsStore((state) => state.streamer);
  const [selectedId, setSelectedId] = useState<RouteId>(FIRST_ROUTE);

  return {
    settings,
    status,
    phase: phaseOf(settings, status),
    streamer,
    selected: routeById(selectedId),
    select: setSelectedId,
    toggle,
    retry,
    newKey,
    change,
    changeRoute,
  };
};

export { useStreamViews };
