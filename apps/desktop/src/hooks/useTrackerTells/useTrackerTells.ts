/* @layer renderer-lib @kind hook */
import { useProfilesStore, useSettings } from '@drizztdourden08/brock-react';
import { TELLS_EVERYTHING, leastTelling } from '@rotp/randomizer';
import type { Placement } from '@rotp/randomizer';
import { ownTellsOf, tellsAllowed } from '@app/game/told';
import type { AppSettings } from '@app/settings.type';
import { useToldStore } from '@app/stores/told-store';
import type { TrackerTelling } from './use-tracker-tells.type';

const useTrackerTells = (placement: Placement | null): TrackerTelling => {
  const { settings } = useSettings<AppSettings>();
  const isFinished = useToldStore((state) => state.isFinished);
  const isRace = useProfilesStore((state) => state.active?.race !== undefined);
  if (placement === null) return { allowed: TELLS_EVERYTHING, tells: TELLS_EVERYTHING };
  const allowed = tellsAllowed({ seed: placement.trackerTells, isFinished, isRace });
  return { allowed, tells: leastTelling([allowed, ownTellsOf(settings)]) };
};

export { useTrackerTells };
