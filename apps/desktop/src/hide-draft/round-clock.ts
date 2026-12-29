/* @layer renderer-components @kind logic */
import type { HideGame } from '@rotp/play-modes';
import { clockText } from './clock-text';

const roundClock = ({ round, now }: HideGame): string => {
  if (round.kind !== 'hiding' && round.kind !== 'seeking') return '';
  return clockText(round.until === null ? now - round.since : round.until - now);
};

export { roundClock };
