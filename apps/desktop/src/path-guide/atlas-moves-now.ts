/* @layer renderer-lib @kind logic */
import type { AtlasMoves } from '@rotp/navigation';
import { entranceDoorOf, placementAsKnown } from '@app/game/moved-entrances';
import { getSessionState } from '@app/game/randomizer-client';

const atlasMovesNow = (): AtlasMoves => {
  const { placement } = getSessionState();
  const entrances = placement === null ? undefined : placementAsKnown(placement).entrances;
  if (entrances === undefined) return {};
  return {
    doors: entrances.map(({ door, leadsTo, isUnknown }) => (
      { door: entranceDoorOf(door), leadsTo: isUnknown === true ? null : entranceDoorOf(leadsTo) })),
  };
};

export { atlasMovesNow };
