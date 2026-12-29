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
import { hideUnopened } from './hide-unopened';
import { shownCheckTexts } from './shown-check-texts';
import type { TrackerRun, TrackerRunInputs } from './use-tracker-data.type';

const useTrackerRun = (inputs: TrackerRunInputs): TrackerRun => {
  const { session, runKind, checkRecords, inventory, completed } = inputs;
  const { placement } = session;
  const streaming = useStreamerMode();
  const foreignOwners = streaming ? undefined : session.foreignOwners;
  const text = useText();
  const leftOpen = useLeftOpenStore((state) => state.checkIds);

  const placementView: PlacementView = useMemo(
    () => namedPlacementView(placement, foreignOwners, text), [placement, foreignOwners, text],
  );
  const liveItems = useMemo(
    () => (runKind === 'normal' ? liveChestItems(checkRecords, inventory, completed) : undefined),
    [runKind, checkRecords, inventory, completed],
  );
  const isRace = useProfilesStore((s) => s.active?.race !== undefined);
  const run: RunContext = useMemo(() => {
    if (!placement) return { kind: runKind, liveItems, shownTexts: shownCheckTexts };
    if (streaming && !isRace) return { ...hideUnopened(placementView, completed), leftOpen, shownTexts: shownCheckTexts };
    return closedKept({
      kind: runKind, placedItems: placementView.itemByCheck,
      foreignItems: placementView.foreignByCheck, spheres: placementView.sphereByCheck,
      leftOpen, shownTexts: shownCheckTexts,
    }, isRace ? completed : null);
  }, [placement, runKind, placementView, liveItems, streaming, isRace, completed, leftOpen]);

  return { placementView, run };
};

export { useTrackerRun };
