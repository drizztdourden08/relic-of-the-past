/* @layer package @kind logic */
import { roundPoints } from '../points/round-points';
import type { HideRules } from '../rules/hide-rules.type';
import type { HidingRound, OverRound, RoundEnd, SeekingRound } from './round-state.type';

const endRound = (round: HidingRound | SeekingRound, rules: HideRules, end: RoundEnd, at: number): OverRound => {
  const { number, hider, seekers } = round;
  const played = round.kind === 'seeking'
    ? { startCount: round.startCount, since: round.since, found: round.found }
    : { startCount: seekers.length, since: null, found: [] };
  const over: OverRound = { kind: 'over', number, hider, seekers, endedAt: at, end, points: {}, ...played };
  return { ...over, points: roundPoints(over, rules) };
};

export { endRound };
