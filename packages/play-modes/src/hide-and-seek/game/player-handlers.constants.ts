/* @layer package @kind constants */
import { noteFinding } from '../round/note-finding';
import { HIDE_LIMITS } from '../rules/hide-rules.constants';
import type { HidePlayer, PlayerEventKind, PlayerHandler } from './hide-game.type';
import { removePlayer } from './remove-player';
import { withRound } from './with-round';

const withAway = (players: readonly HidePlayer[], player: string, awaySince: number | null): HidePlayer[] => (
  players.map((one) => (one.id === player ? { ...one, awaySince } : one))
);

const comeBack: PlayerHandler = (game, player) => ({ ...game, players: withAway(game.players, player, null) });

const loseContact: PlayerHandler = (game, player) => {
  const isAway = game.players.some(({ id, awaySince }) => id === player && awaySince !== null);
  return isAway ? game : { ...game, players: withAway(game.players, player, game.now) };
};

const addPlayer: PlayerHandler = (game, player) => {
  const { players, order, round } = game;
  if (players.some(({ id }) => id === player)) return comeBack(game, player);
  if (players.length >= HIDE_LIMITS.players.max) return game;
  return {
    ...game,
    players: [...players, { id: player, awaySince: null }],
    order: order.includes(player) ? order : [...order, player],
    round: round.kind === 'hiding' ? { ...round, seekers: [...round.seekers, player] }
      : round.kind === 'waiting' && round.hider === '' ? { ...round, hider: player } : round,
  };
};

const PLAYER_HANDLERS: Readonly<Record<PlayerEventKind, PlayerHandler>> = {
  found: (game, player) => withRound(game, noteFinding(game.round, game.rules, { player, at: game.now })),
  join: addPlayer,
  leave: removePlayer,
  lost: loseContact,
  back: comeBack,
};

export { PLAYER_HANDLERS };
