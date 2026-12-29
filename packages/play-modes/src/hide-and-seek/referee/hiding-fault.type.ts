/* @layer package @kind types */
import type { HidingPlace } from '../found/hiding-place.type';
import type { HideRules } from '../rules/hide-rules.type';

type HidingFault = 'never' | 'kind' | 'region' | 'not-standing' | 'no-way';

interface HidingCheck {
  rules: Pick<HideRules, 'places'>;
  spot: HidingPlace;
  isStanding: boolean;
  hasWay: boolean;
}

export type { HidingCheck, HidingFault };
