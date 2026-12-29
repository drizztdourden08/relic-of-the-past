/* @layer renderer-app @kind logic */
import type { HideRules, PlaceKind } from '@rotp/play-modes';
import { hidingRegions } from './hiding-regions';

const withPlaceKinds = (rules: HideRules, kinds: readonly PlaceKind[]): HideRules => {
  const places = { ...rules.places, kinds };
  const known = new Set<string>(hidingRegions({ places }).map(({ location: { id } }) => id));
  const regions = places.regions?.filter((id) => known.has(id)) ?? [];
  return { ...rules, places: { kinds, regions: regions.length === 0 ? null : regions } };
};

export { withPlaceKinds };
