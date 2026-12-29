/* @layer package @kind logic */
import type { HideGame } from '../game/hide-game.type';
import type { Standing } from './points.type';

const standings = ({ results, players }: Pick<HideGame, 'results' | 'players'>): Standing[] => {
  const totals = new Map<string, number>(players.map(({ id }) => [id, 0]));
  for (const { points } of results) {
    for (const [player, won] of Object.entries(points)) totals.set(player, (totals.get(player) ?? 0) + won);
  }
  const here = new Set(players.map(({ id }) => id));
  return [...totals]
    .map(([player, points]) => ({
      player,
      points,
      place: [...totals.values()].filter((other) => other > points).length + 1,
      isHere: here.has(player),
    }))
    .sort((one, other) => one.place - other.place);
};

export { standings };
