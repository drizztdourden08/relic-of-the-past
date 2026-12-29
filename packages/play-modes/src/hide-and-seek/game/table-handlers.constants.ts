/* @layer package @kind constants */
import { beginSeeking } from '../round/begin-seeking';
import { endRound } from '../round/end-round';
import { secondsAfter } from '../round/seconds-after';
import type { TableEventKind, TableHandler } from './hide-game.type';
import { nextHider } from './next-hider';
import { startRefusal } from './start-refusal';
import { withRound } from './with-round';

const startRound: TableHandler = (game) => {
  if (startRefusal(game) !== null) return game;
  const { round: { number, hider }, players, rules, now } = game;
  const seekers = players.map(({ id }) => id).filter((id) => id !== hider);
  return { ...game, round: { kind: 'hiding', number, hider, seekers, since: now, until: secondsAfter(now, rules.hideSeconds) } };
};

const endHiding: TableHandler = (game) => (
  game.round.kind === 'hiding' ? { ...game, round: beginSeeking(game.round, game.rules, game.now) } : game
);

const callNext: TableHandler = (game) => {
  if (game.round.kind !== 'over') return game;
  return { ...game, round: { kind: 'waiting', number: game.round.number + 1, hider: nextHider(game) ?? '' } };
};

const stopGame: TableHandler = (game) => {
  const { round, rules, now } = game;
  const closed = round.kind === 'hiding' || round.kind === 'seeking' ? withRound(game, endRound(round, rules, 'stopped', now)) : game;
  return { ...closed, end: 'stopped' };
};

const TABLE_HANDLERS: Readonly<Record<TableEventKind, TableHandler>> = {
  time: (game) => game,
  start: startRound,
  hidden: endHiding,
  next: callNext,
  stop: stopGame,
};

export { TABLE_HANDLERS };
