/* @layer bridge-wasm @kind logic */
import type { LocationKey } from '../world/location-key';
import type { TelepathicHint } from '../world/telepathic-hints';

const hintedPlacesOf = (hint: TelepathicHint): readonly LocationKey[] => {
  if (hint.kind === 'pair') return hint.locations;
  return hint.kind === 'place' || hint.kind === 'item' ? [hint.location] : [];
};

export { hintedPlacesOf };
