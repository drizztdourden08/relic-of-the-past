/* @layer package @kind logic */
import { drawOne } from '../seed/draw-one';
import { shuffled } from '../seed/shuffled';
import type { HideGame, NewHideGame } from './hide-game.type';

const firstHiderOf = ({ rules, players, seed, firstHider }: NewHideGame, order: readonly string[]): string => {
  if (firstHider !== undefined && players.includes(firstHider)) return firstHider;
  const chosen = rules.nextHider === 'same' ? players[0] : rules.nextHider === 'random-order' ? order[0] : drawOne(players, seed, 'hider:1');
  return chosen ?? '';
};

const openHideGame = (request: NewHideGame): HideGame => {
  const { rules, seed } = request;
  const players = [...new Set(request.players)];
  const order = shuffled(players, seed);
  return {
    rules,
    seed,
    now: 0,
    players: players.map((id) => ({ id, awaySince: null })),
    order,
    round: { kind: 'waiting', number: 1, hider: firstHiderOf({ ...request, players }, order) },
    results: [],
    end: null,
  };
};

export { openHideGame };
