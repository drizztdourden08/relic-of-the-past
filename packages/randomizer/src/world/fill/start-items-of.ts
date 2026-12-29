/* @layer shared-game @kind logic */
import { NO_START_GEAR } from '../start-of-game';
import type { StartGear } from '../start-of-game';
import type { FillWorld } from './fill-world.type';
import type { Placement } from './placement.type';

const startItemsOf = ({ world }: FillWorld, gearFrom: StartGear['from'] = 'file'): Pick<Placement, 'startGear' | 'startItems'> => {
  const { startItems = [], startGear = NO_START_GEAR } = world.options;
  const { items, bombs, arrows, rupees } = startGear;
  return {
    ...(startItems.length === 0 ? {} : { startItems }),
    ...(items.length + bombs + arrows + rupees === 0 ? {} : { startGear: { ...startGear, from: gearFrom } }),
  };
};

export { startItemsOf };
