/* @layer package @kind logic */
import type { HideRules } from '../rules/hide-rules.type';
import type { HidingRound, SeekingRound } from './round-state.type';
import { secondsAfter } from './seconds-after';

const beginSeeking = ({ number, hider, seekers }: HidingRound, rules: HideRules, at: number): SeekingRound => ({
  kind: 'seeking',
  number,
  hider,
  seekers,
  startCount: seekers.length,
  since: at,
  until: secondsAfter(at, rules.roundSeconds),
  found: [],
});

export { beginSeeking };
