/* @layer renderer-widgets @kind hook */
import { useMemo } from 'react';
import { sendWidgetAction, useSettings } from '@drizztdourden08/brock-react';
import type { TrackerPath } from '@app/compounds/ChecksTracker';
import { PATH_ACTION, PATH_PRICES, pathOn } from '@app/path-guide';
import type { PathAsk } from '@app/path-guide';
import type { AppSettings } from '@app/settings.type';
import { usePathGuideStore } from '@app/stores/path-guide-store';

const ask = (target: string, isOpen: boolean, tricks: string): void => sendWidgetAction<PathAsk>(PATH_ACTION, { target, isOpen, tricks });

const useTrackerPath = (): TrackerPath | undefined => {
  const { settings } = useSettings<AppSettings>();
  const target = usePathGuideStore((state) => state.target);
  const isOn = pathOn(settings);
  return useMemo(() => (isOn ? { target, prices: PATH_PRICES, onAsk: ask } : undefined), [isOn, target]);
};

export { useTrackerPath };
