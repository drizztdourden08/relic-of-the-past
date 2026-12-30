/* @layer renderer-lib @kind hook */
import { useMemo } from 'react';
import { useProfilesStore, useText } from '@drizztdourden08/brock-react';
import { liveChestItems } from '@rotp/game-data';
import type { RunContext } from '@rotp/game-data';
import { namedPlacementView } from '../../game/randomizer-client';
import type { NamedPlacementView } from '../../game/randomizer-client';
import { useGameUIStore } from '../../stores/game-ui-store';
import { useLeftOpenStore } from '../../stores/left-open-store';
import { useStreamerMode } from '../useStreamerMode';
import { closedKept } from './closed-kept';
import { hideUnopened } from './hide-unopened';
import { prizesKept } from './prizes-kept';
import { shownCheckTexts } from './shown-check-texts';
import { untoldPrizesOf } from './untold-prizes-of';
import type { TrackerRun, TrackerRunInputs } from './use-tracker-data.type';
import { NO_CHECKS } from './use-tracker-data.constants';

const useTrackerRun = (inputs: TrackerRunInputs): TrackerRun => {
  const { session, runKind, checkRecords, inventory, completed, opened, tellsPrizes } = inputs;
  const { placement } = session;
  const streaming = useStreamerMode();
  const foreignOwners = streaming ? undefined : session.foreignOwners;
  const text = useText();
  const leftOpen = useLeftOpenStore((state) => state.checkIds);

  const placementView: NamedPlacementView = useMemo(
    () => namedPlacementView(placement, foreignOwners, text), [placement, foreignOwners, text],
  );
  const liveItems = useMemo(
    () => (runKind === 'normal' ? liveChestItems(checkRecords, inventory, completed) : undefined),
    [runKind, checkRecords, inventory, completed],
  );
  const compasses = useGameUIStore((state) => state.dungeonProgress.compasses);
  const untold = useMemo(
    () => (tellsPrizes ? NO_CHECKS : untoldPrizesOf({ placement, compasses, opened })), [tellsPrizes, placement, compasses, opened],
  );
  const isRace = useProfilesStore((s) => s.active?.race !== undefined);
  const run: RunContext = useMemo(() => {
    if (!placement) return { kind: runKind, liveItems, shownTexts: shownCheckTexts };
    if (streaming && !isRace) return { ...hideUnopened(placementView, opened), leftOpen, shownTexts: shownCheckTexts };
    return prizesKept(closedKept({
      kind: runKind, placedItems: placementView.itemByCheck,
      foreignItems: placementView.foreignByCheck, itemPictures: placementView.pictureByCheck, spheres: placementView.sphereByCheck,
      leftOpen, shownTexts: shownCheckTexts,
    }, isRace ? opened : null), untold);
  }, [placement, runKind, placementView, liveItems, streaming, isRace, opened, leftOpen, untold]);

  return { placementView, run };
};

export { useTrackerRun };
