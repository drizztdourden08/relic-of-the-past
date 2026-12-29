/* @layer renderer-lib @kind logic */
import type { SliceKind } from '@rotp/stream-views';
import { activeRace } from '@app/game/race/active-race';
import { WIDGETS_OF_SLICE } from './stream-feed.constants';

const raceAllowsSlice = (kind: SliceKind): boolean => {
  const race = activeRace();
  const widgets = WIDGETS_OF_SLICE[kind];
  return race === undefined || widgets === undefined || widgets.some((id) => race.widgets.includes(id));
};

export { raceAllowsSlice };
