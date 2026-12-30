/* @layer bridge-wasm @kind logic */
import { fireRegistryState } from '@rotp/randomizer';
import { useToldStore } from '@app/stores/told-store';
import { checkOfLocation } from './check-of-location';
import { lookItemOf } from './look-item-of';
import { toldRoundState } from './told-round-state';

const onItemSeen = (fireId: number, look: number): void => {
  const { round } = toldRoundState;
  const location = fireRegistryState.locationByFireId.get(fireId);
  if (round === null || location === undefined) return;
  const check = checkOfLocation(location);
  const item = lookItemOf(round.placement, look);
  useToldStore.getState().add({ named: [check], ...(item === undefined ? {} : { looks: { [check]: item } }) });
};

export { onItemSeen };
