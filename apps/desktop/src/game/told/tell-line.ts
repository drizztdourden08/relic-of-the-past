/* @layer bridge-wasm @kind logic */
import { itemKindsOf } from '@rotp/randomizer';
import type { ToldByLine } from '@rotp/randomizer';
import { useToldStore } from '@app/stores/told-store';
import { checkOfLocation } from './check-of-location';
import { toldRoundState } from './told-round-state';

const tellLine = ({ locations, as }: ToldByLine): void => {
  const { round } = toldRoundState;
  if (round === null) return;
  const { add } = useToldStore.getState();
  if (as === 'name') {
    add({ named: locations.map(checkOfLocation) });
    return;
  }
  const kinds = itemKindsOf(round.placement);
  add({ kinds: Object.fromEntries(locations.map((location) => [checkOfLocation(location), kinds.get(location) ?? 'other'])) });
};

export { tellLine };
