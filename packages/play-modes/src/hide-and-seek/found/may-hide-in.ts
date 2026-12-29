/* @layer package @kind logic */
import type { HideRules, PlaceKind } from '../rules/hide-rules.type';

const mayHideIn = ({ places }: Pick<HideRules, 'places'>, kind: PlaceKind, region: string | null): boolean => (
  places.kinds.includes(kind) && (places.regions === null || (region !== null && places.regions.includes(region)))
);

export { mayHideIn };
