/* @layer package @kind logic */
import { dropFromRound } from '../round/drop-from-round';
import { gameEnd } from './game-end';
import type { PlayerHandler } from './hide-game.type';
import { nextHider } from './next-hider';
import { withRound } from './with-round';

const removePlayer: PlayerHandler = (game, player) => {
  if (!game.players.some(({ id }) => id === player)) return game;
  const left = { ...game, players: game.players.filter(({ id }) => id !== player) };
  const { round, rules, now } = left;
  if (round.kind === 'hiding' || round.kind === 'seeking') return withRound(left, dropFromRound(round, rules, { player, at: now }));
  const between = { ...left, end: gameEnd(left) };
  if (round.kind === 'over' || round.hider !== player) return between;
  return { ...between, round: { ...round, hider: nextHider(left) ?? '' } };
};

export { removePlayer };
