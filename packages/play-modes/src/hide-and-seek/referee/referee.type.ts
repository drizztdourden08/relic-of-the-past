/* @layer package @kind types */
import type { Spot } from '../found/place.type';
import type { HideRules } from '../rules/hide-rules.type';

interface RefereeSample {
  hider: Spot;
  seekers: ReadonlyMap<string, Spot>;
  isWallBetween: (seeker: Spot) => boolean;
  at: number;
}

interface RefereeView {
  found: readonly string[];
  close: number;
}

type FoundRules = Pick<HideRules, 'found'>;

export type { FoundRules, RefereeSample, RefereeView };
