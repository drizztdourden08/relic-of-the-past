/* @layer renderer-lib @kind logic */
import type { AtlasMoves } from '@rotp/navigation';
import { entranceDoorOf, entrancesNow } from '@app/game/moved-entrances';

const atlasMovesNow = (): AtlasMoves => {
  const entrances = entrancesNow.known();
  if (entrances.length === 0) return {};
  return {
    doors: entrances.map(({ door, leadsTo, isUnknown }) => (
      { door: entranceDoorOf(door), leadsTo: isUnknown === true ? null : entranceDoorOf(leadsTo) })),
  };
};

export { atlasMovesNow };
