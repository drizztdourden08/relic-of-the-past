/* @layer bridge-wasm @kind logic */
import { hintedPlacesOf } from './hinted-places-of';
import type { RotpSlotData } from '../archipelago/slot-data.type';
import type { Placement } from '../world/fill/placement.type';

const onlineHintsOf = (
  { telepathicHints }: RotpSlotData, locations: Placement['locations'],
): Pick<Placement, 'telepathicHints'> => {
  if (telepathicHints === undefined) return {};
  const told = telepathicHints.filter((hint) => hintedPlacesOf(hint).every((place) => locations[place] !== undefined));
  return told.length > 0 ? { telepathicHints: told } : {};
};

export { onlineHintsOf };
