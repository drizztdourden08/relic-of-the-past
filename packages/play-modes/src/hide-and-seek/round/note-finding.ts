/* @layer package @kind logic */
import type { HideRules } from '../rules/hide-rules.type';
import { closeIfDone } from './close-if-done';
import type { Finding, RoundState } from './round-state.type';

const noteFinding = (round: RoundState, rules: HideRules, { player, at }: Finding): RoundState => {
  if (round.kind !== 'seeking' || !round.seekers.includes(player)) return round;
  if (round.found.some((finding) => finding.player === player)) return round;
  return closeIfDone({ ...round, found: [...round.found, { player, at }] }, rules, at);
};

export { noteFinding };
