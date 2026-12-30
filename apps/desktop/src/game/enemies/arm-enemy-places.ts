/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import type { SeedEnemies } from '@rotp/randomizer';
import { enemiesNow } from './enemies-now';

const armEnemyPlaces = (enemies: SeedEnemies | undefined): void => {
  enemiesNow.set(enemies);
  const core = getModule();
  if (core === null) return;
  core.ccall('WasmClearEnemyPlaces', null, [], []);
  enemies?.places.forEach((swap) => core.ccall('WasmAddEnemyPlace', 'number', ['number', 'number', 'number'], [...swap]));
  enemies?.keys.forEach((move) => core.ccall('WasmSetEnemyKeyHolder', 'number', ['number', 'number'], [...move]));
};

export { armEnemyPlaces };
