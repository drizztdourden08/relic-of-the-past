/* @layer renderer-lib @kind hook */
import { useMemo } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { liveChestItems } from '@rotp/game-data';
import type { RunContext } from '@rotp/game-data';
import { TELLS_EVERYTHING, leastTelling } from '@rotp/randomizer';
import { toldRun } from '@app/game/told';
import { namedPlacementView } from '../../game/randomizer-client';
import type { NamedPlacementView } from '../../game/randomizer-client';
import { useGameUIStore } from '../../stores/game-ui-store';
import { useLeftOpenStore } from '../../stores/left-open-store';
import { useStreamerMode } from '../useStreamerMode';
import { useTrackerTells } from '../useTrackerTells';
import { prizesKept } from './prizes-kept';
import { shownCheckTexts } from './shown-check-texts';
import { untoldPrizesOf } from './untold-prizes-of';
import { useRunFacts } from './useRunFacts';
import type { TrackerRun, TrackerRunInputs } from './use-tracker-data.type';
import { NO_CHECKS } from './use-tracker-data.constants';

const useTrackerRun = (inputs: TrackerRunInputs): TrackerRun => {
  const { session, runKind, checkRecords, inventory, completed, opened, tellsAll } = inputs;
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
    () => (tellsAll ? NO_CHECKS : untoldPrizesOf({ placement, compasses, opened })), [tellsAll, placement, compasses, opened],
  );
  const telling = useTrackerTells(placement);
  const tells = tellsAll ? TELLS_EVERYTHING : leastTelling([telling.tells, streaming ? 'revealed' : TELLS_EVERYTHING]);
  const facts = useRunFacts({ placement, opened, untold, isStreaming: streaming });
  const run: RunContext = useMemo(() => {
    if (!placement) return { kind: runKind, liveItems, shownTexts: shownCheckTexts };
    const whole = prizesKept({
      kind: runKind, placedItems: placementView.itemByCheck,
      foreignItems: placementView.foreignByCheck, itemPictures: placementView.pictureByCheck, spheres: placementView.sphereByCheck,
      leftOpen, shownTexts: shownCheckTexts,
    }, untold);
    return toldRun(whole, tells, facts);
  }, [placement, runKind, placementView, liveItems, leftOpen, untold, tells, facts]);

  return { placementView, run, telling };
};

export { useTrackerRun };
