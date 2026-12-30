/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { hudClockScope } from '@rotp/hud';
import { useDayClockStore } from '@app/stores/day-clock-store';

const useDayClock = (): Record<string, number> => {
  const hour = useDayClockStore((s) => (s.hour === null ? null : Math.floor(s.hour)));
  return useMemo(() => hudClockScope(hour), [hour]);
};

export { useDayClock };
