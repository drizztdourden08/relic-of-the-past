/* @layer package @kind types */
import type { PlaceKind } from '../rules/hide-rules.type';
import type { Place } from './place.type';

interface HidingPlace {
  place: Pick<Place, 'world' | 'screen'>;
  kind: PlaceKind;
  region: string | null;
}

export type { HidingPlace };
