/* @layer renderer-lib @kind hook */
import { useMemo } from 'react';
import { useProfilesStore, useText } from '@drizztdourden08/brock-react';
import { liveChestItems } from '@rotp/game-data';
import type { RunContext } from '@rotp/game-data';
import { namedPlacementView } from '../../game/randomizer-client';
import type { PlacementView } from '../../game/randomizer-client';
import { useLeftOpenStore } from '../../stores/left-open-store';
import { useStreamerMode } from '../useStreamerMode';
import { closedKept } from './closed-kept';
import { shownCheckTexts } from './shown-check-texts';
import type { TrackerRun, TrackerRunInputs } from './use-tracker-data.type';

const useTrackerRun = (inputs: TrackerRunInputs): TrackerRun => {
  const { session, runKind, checkRecords, inventory, completed } = inputs;
  const { placement } = session;
  const foreignOwners = useStreamerMode() ? undefined : session.foreignOwners;
  const text = useText();
  const leftOpen = useLeftOpenStore((state) => state.checkIds);

  const placementView: PlacementView = useMemo(
    () => namedPlacementView(placement, foreignOwners, text), [placement, foreignOwners, text],
  );
  const liveItems = useMemo(
    () => (runKind === 'normal' ? liveChestItems(checkRecords, inventory, completed) : undefined),
    [runKind, checkRecords, inventory, completed],
  );
  const hidden = useProfilesStore((s) => s.active?.race !== undefined);
  const run: RunContext = useMemo(
    () => (placement
      ? closedKept({
        kind: runKind, placedItems: placementView.itemByCheck,
        foreignItems: placementView.foreignByCheck, spheres: placementView.sphereByCheck,
        leftOpen, shownTexts: shownCheckTexts,
      }, hidden ? completed : null)
      : { kind: runKind, liveItems, shownTexts: shownCheckTexts }),
    [placement, runKind, placementView, liveItems, leftOpen, hidden, completed],
  );

  return { placementView, run };
};

export { useTrackerRun };
