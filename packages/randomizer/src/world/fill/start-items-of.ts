/* @layer shared-game @kind logic */
import type { FillWorld } from './fill-world.type';
import type { Placement } from './placement.type';

const startItemsOf = ({ world }: FillWorld): Pick<Placement, 'startItems'> => {
  const { startItems = [] } = world.options;
  return startItems.length === 0 ? {} : { startItems };
};

export { startItemsOf };
