/* @layer renderer-widgets @kind hook */
import { useSettings } from '@drizztdourden08/brock-react';
import { TELLS_EVERYTHING, TRACKER_TELLS } from '@rotp/randomizer';
import { useSessionState } from '@app/hooks/useTrackerData';
import { useTrackerTells } from '@app/hooks/useTrackerTells';
import type { AppSettings } from '@app/settings.type';
import { HIDING_LEVELS } from '../ChecksWidget.constants';
import type { TellsChoice } from '../ChecksWidget.type';

const useTellsChoice = (): TellsChoice | null => {
  const { placement } = useSessionState();
  const { settings, patch } = useSettings<AppSettings>();
  const { allowed, tells } = useTrackerTells(placement);
  if (placement === null) return null;
  const isLocked = allowed !== TELLS_EVERYTHING;
  const levels = HIDING_LEVELS.filter((level) => TRACKER_TELLS.indexOf(level) >= TRACKER_TELLS.indexOf(allowed));
  return {
    allowed,
    tells,
    isLocked,
    hides: isLocked || settings.trackerHides,
    level: levels.find((each) => each === tells) ?? settings.trackerHidesTo,
    levels,
    onHides: (trackerHides) => patch({ trackerHides }),
    onLevel: (chosen) => {
      const trackerHidesTo = levels.find((level) => level === chosen);
      if (trackerHidesTo !== undefined) patch({ trackerHides: true, trackerHidesTo });
    },
  };
};

export { useTellsChoice };
