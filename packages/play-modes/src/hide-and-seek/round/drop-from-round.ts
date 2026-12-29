/* @layer package @kind logic */
import type { HideRules } from '../rules/hide-rules.type';
import { closeIfDone } from './close-if-done';
import { endRound } from './end-round';
import type { Finding, RoundState } from './round-state.type';

const dropFromRound = (round: RoundState, rules: HideRules, { player, at }: Finding): RoundState => {
  if (round.kind === 'waiting' || round.kind === 'over') return round;
  if (round.hider === player) return endRound(round, rules, 'hider-left', at);
  const hasFound = round.kind === 'seeking' && round.found.some((finding) => finding.player === player);
  if (hasFound || !round.seekers.includes(player)) return round;
  return closeIfDone({ ...round, seekers: round.seekers.filter((id) => id !== player) }, rules, at);
};

export { dropFromRound };
