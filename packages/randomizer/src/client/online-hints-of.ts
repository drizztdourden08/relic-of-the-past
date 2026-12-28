/* @layer bridge-wasm @kind logic */
import type { RotpSlotData } from '../archipelago/slot-data.type';
import type { Placement } from '../world/fill/placement.type';
import type { LocationKey } from '../world/location-key';
import type { TelepathicHint } from '../world/telepathic-hints';

const placesOf = (hint: TelepathicHint): readonly LocationKey[] => {
  if (hint.kind === 'pair') return hint.locations;
  return hint.kind === 'place' || hint.kind === 'item' ? [hint.location] : [];
};

const onlineHintsOf = (
  { telepathicHints }: RotpSlotData, locations: Placement['locations'],
): Pick<Placement, 'telepathicHints'> => {
  if (telepathicHints === undefined) return {};
  const told = telepathicHints.filter((hint) => placesOf(hint).every((place) => locations[place] !== undefined));
  return told.length > 0 ? { telepathicHints: told } : {};
};

export { onlineHintsOf };
