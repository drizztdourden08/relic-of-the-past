/* @layer renderer-lib @kind hook */
import { useMemo } from 'react';
import { buildGroupTree, filterChecks } from '@rotp/game-data';
import { countTrackerStats } from './count-tracker-stats';
import type { ShownTree, ShownTreeInputs } from './use-tracker-data.type';
import { AREAS_ONLY, EMPTY_FILTER } from './use-tracker-data.constants';

const useShownTree = ({ checks, snapshot, run, filter: chosenFilter, grouping: chosenGrouping }: ShownTreeInputs): ShownTree => {
  const hidesPlaces = run.hidesPlaces === true;
  const filter = hidesPlaces ? EMPTY_FILTER : chosenFilter;
  const grouping = hidesPlaces ? AREAS_ONLY : chosenGrouping;
  const stats = useMemo(() => countTrackerStats(checks, filter, run, snapshot), [snapshot, checks, filter, run]);
  const shown = useMemo(() => filterChecks(checks, filter, snapshot, run), [checks, filter, snapshot, run]);
  const groupTree = useMemo(() => buildGroupTree(shown, snapshot, grouping, run), [shown, snapshot, grouping, run]);
  return { stats, groupTree };
};

export { useShownTree };
