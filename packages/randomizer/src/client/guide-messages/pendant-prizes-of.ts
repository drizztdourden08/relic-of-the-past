/* @layer bridge-wasm @kind logic */
import { ITEM } from '../../world/item-ids';
import { PRIZE_LOCATIONS } from '../../world/scope-tables';
import type { LocationKey } from '../../world/location-key';
import type { Placement } from '../../world/fill/placement.type';

const pendantPrizesOf = ({ locations }: Placement): readonly LocationKey[] =>
  [...PRIZE_LOCATIONS].filter((location) => locations[location] === ITEM.greenPendant);

export { pendantPrizesOf };
