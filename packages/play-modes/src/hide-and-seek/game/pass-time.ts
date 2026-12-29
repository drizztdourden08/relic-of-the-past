/* @layer package @kind logic */
import { endRound } from '../round/end-round';
import { LOST_GRACE_MS } from './game.constants';
import type { HideGame } from './hide-game.type';
import { removePlayer } from './remove-player';
import { TABLE_HANDLERS } from './table-handlers.constants';
import { withRound } from './with-round';

interface Due {
  at: number;
  run: (game: HideGame) => HideGame;
}

const roundDue = ({ round }: HideGame): Due[] => {
  if ((round.kind !== 'hiding' && round.kind !== 'seeking') || round.until === null) return [];
  const { until } = round;
  if (round.kind === 'hiding') return [{ at: until, run: TABLE_HANDLERS.hidden }];
  return [{ at: until, run: (game) => withRound(game, endRound(round, game.rules, 'time', until)) }];
};

const awayDue = ({ players }: HideGame): Due[] => players.flatMap(({ id, awaySince }) => (
  awaySince === null ? [] : [{ at: awaySince + LOST_GRACE_MS, run: (game: HideGame) => removePlayer(game, id) }]
));

const passTime = (game: HideGame, at: number): HideGame => {
  let passed = game;
  while (passed.end === null) {
    const [due] = [...roundDue(passed), ...awayDue(passed)].filter((one) => one.at <= at).sort((one, other) => one.at - other.at);
    if (!due) break;
    passed = due.run({ ...passed, now: Math.max(passed.now, due.at) });
  }
  return { ...passed, now: Math.max(passed.now, at) };
};

export { passTime };
