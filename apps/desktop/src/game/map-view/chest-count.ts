/* @layer renderer-lib @kind logic */
import { raceShowsChecks } from '@app/game/race/race-shows-checks';
import { FIRST_CHEST_BIT } from './map-view.constants';
import type { FloorPlan } from './map-page.type';

const chestCount = ({ map, facts: { save } }: FloorPlan): { open: number; all: number } => {
  if (!raceShowsChecks()) return { open: 0, all: 0 };
  const chests = Object.entries(map.rooms).flatMap(([id, { chests: own = [] }]) => own.map(({ index }) => ({ id: Number(id), index })));
  return { all: chests.length, open: chests.filter(({ id, index }) => (save.roomWord(id) & (FIRST_CHEST_BIT << index)) !== 0).length };
};

export { chestCount };
