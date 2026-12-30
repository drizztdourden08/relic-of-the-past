/* @layer shared-game @kind logic */
import { ENEMY_PLACES } from '@rotp/game-data';
import { createRng } from '../../rng';
import { drawTicked } from '../setting-pattern';
import type { EnemyRoom } from '@rotp/game-data';

const keyHolderOf = (seed: string, { key, places }: EnemyRoom, moves: boolean): number | undefined => {
  const own = key?.[0];
  if (own === undefined || !moves) return own;
  const isSafe = (entry: number): boolean => places.some(({ entry: held, type }) => held === entry && ENEMY_PLACES.kinds[type]?.safe === true);
  const drawn = drawTicked(createRng(`${seed}:key`), (key ?? []).filter((entry) => entry === own || isSafe(entry)).map(String));
  return drawn === undefined ? own : Number(drawn);
};

export { keyHolderOf };
