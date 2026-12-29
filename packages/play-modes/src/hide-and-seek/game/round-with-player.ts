/* @layer package @kind logic */
import type { RoundState } from '../round/round-state.type';

const roundWithPlayer = (round: RoundState, player: string): RoundState => {
  if (round.kind === 'hiding') return { ...round, seekers: [...round.seekers, player] };
  return round.kind === 'waiting' && round.hider === '' ? { ...round, hider: player } : round;
};

export { roundWithPlayer };
