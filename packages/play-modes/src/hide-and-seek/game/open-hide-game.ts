/* @layer package @kind logic */
import { drawOne } from '../seed/draw-one';
import { shuffled } from '../seed/shuffled';
import type { HideGame, HideGameSetup } from './hide-game.type';

const firstHiderOf = ({ rules: { nextHider }, players, seed, firstHider }: HideGameSetup, order: readonly string[]): string => {
  if (firstHider !== undefined && players.includes(firstHider)) return firstHider;
  if (nextHider === 'same') return players[0] ?? '';
  if (nextHider === 'random-order') return order[0] ?? '';
  return drawOne(players, seed, 'hider:1') ?? '';
};

const openHideGame = (setup: HideGameSetup): HideGame => {
  const { rules, seed } = setup;
  const players = [...new Set(setup.players)];
  const order = shuffled(players, seed);
  return {
    rules,
    seed,
    now: 0,
    players: players.map((id) => ({ id, awaySince: null })),
    order,
    round: { kind: 'waiting', number: 1, hider: firstHiderOf({ ...setup, players }, order) },
    results: [],
    end: null,
  };
};

export { openHideGame };
