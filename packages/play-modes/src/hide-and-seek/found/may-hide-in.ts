/* @layer package @kind logic */
import type { HideRules } from '../rules/hide-rules.type';
import type { HidingPlace } from './hiding-place.type';
import { isShutRoom } from './is-shut-room';

const mayHideIn = ({ places }: Pick<HideRules, 'places'>, { place, kind, region }: HidingPlace): boolean => (
  !isShutRoom(place) && places.kinds.includes(kind) && (places.regions === null || (region !== null && places.regions.includes(region)))
);

export { mayHideIn };
