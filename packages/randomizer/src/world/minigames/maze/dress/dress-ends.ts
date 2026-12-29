/* @layer shared-game @kind logic */
import { itemAt } from '../../../../checked-access';
import { SIGN, STONE } from '../maze-tiles.constants';
import type { MazeEntry } from '../maze.type';
import {
  HIDDEN_KINDS, MOST_BUSHES, MOST_STONES, MOST_STUMPS, SIGN_CHANCE, STONE_CHANCE,
} from './dress-ends.constants';
import type { EndsToDress } from './dress-maze.type';
import { keptTiles } from './kept-tiles';
import { putBushes } from './put-bushes';
import { putStump } from './put-stump';

const dressEnds = ({ map, cells, walls, plan, rng, settings }: EndsToDress): readonly MazeEntry[] => {
  const kept = keptTiles(plan);
  const finds: MazeEntry[] = [];
  const used = { stumps: 0, stones: 0, signs: 0 };
  for (const end of rng.shuffle(plan.ends.filter((cell) => !kept.has(cell)))) {
    const roll = rng.next();
    if (used.stumps < MOST_STUMPS && putStump(map, walls, end)) used.stumps += 1;
    else if (used.signs === 0 && roll < SIGN_CHANCE) {
      used.signs = 1;
      map.set(end, SIGN);
    } else if (used.stones < MOST_STONES && roll < STONE_CHANCE) {
      used.stones += 1;
      map.set(end, STONE);
    } else if (rng.next() * 100 < settings.bushPercent) {
      putBushes({ map, cells, plan, kept, end, length: 1 + rng.int(MOST_BUSHES) });
      if (settings.finds) finds.push({ tile: end, value: itemAt(HIDDEN_KINDS, rng.int(HIDDEN_KINDS.length)) });
    }
  }
  return finds;
};

export { dressEnds };
