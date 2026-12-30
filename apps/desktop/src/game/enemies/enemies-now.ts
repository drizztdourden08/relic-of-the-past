/* @layer bridge-wasm @kind logic */
import { enemyKeySpotsOf } from '@rotp/randomizer';
import type { CheckSpot, SeedEnemies } from '@rotp/randomizer';

const createEnemiesNow = () => {
  let enemies: SeedEnemies | undefined;
  return {
    set: (next: SeedEnemies | undefined): void => { enemies = next; },
    spots: (): Readonly<Record<string, CheckSpot>> => enemyKeySpotsOf(enemies),
  };
};

const enemiesNow = createEnemiesNow();

export { enemiesNow };
