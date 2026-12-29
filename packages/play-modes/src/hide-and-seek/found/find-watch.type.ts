/* @layer package @kind types */
import type { HideRules } from '../rules/hide-rules.type';
import type { Place, Spot } from './place.type';

interface FindWatch {
  hiderPlace: Place | null;
  safeUntil: number | null;
  nearSince: number | null;
}

interface FindSample {
  rules: Pick<HideRules, 'found'>;
  hider: Spot;
  seeker: Spot;
  at: number;
}

interface WatchedFind {
  watch: FindWatch;
  isFound: boolean;
}

export type { FindSample, FindWatch, WatchedFind };
