/* @layer package @kind logic */
import type { HideRules } from '../rules/hide-rules.type';
import { endRound } from './end-round';
import type { HidingRound, OverRound, SeekingRound } from './round-state.type';

const closeIfDone = (round: HidingRound | SeekingRound, rules: HideRules, at: number): HidingRound | SeekingRound | OverRound => {
  if (round.seekers.length === 0) return endRound(round, rules, 'no-seekers', at);
  if (round.kind === 'hiding' || round.found.length < round.seekers.length) return round;
  return endRound(round, rules, 'all-found', at);
};

export { closeIfDone };
