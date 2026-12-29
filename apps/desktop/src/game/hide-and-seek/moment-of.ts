/* @layer bridge-wasm @kind logic */
import type { HideGame } from '@rotp/play-modes';
import type { RoundMoment, RoundPart } from './create-player.type';

const partOf = ({ round }: HideGame, me: string): RoundPart => {
  if (round.hider === me) return 'hider';
  return 'seekers' in round && round.seekers.includes(me) ? 'seeker' : 'none';
};

const momentOf = (tableId: string, game: HideGame, me: string): RoundMoment => {
  const { kind, number } = game.round;
  return { key: `${tableId}:${number}`, kind, part: partOf(game, me) };
};

export { momentOf };
