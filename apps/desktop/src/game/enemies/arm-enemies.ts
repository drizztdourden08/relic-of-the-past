/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import type { SeedDrops } from '@rotp/randomizer';
import { DROPS_PER_LIST, DROP_PLACES, ENEMY_GROUPS, ORIGINAL_PERCENT } from '@rotp/randomizer';
import { setSeedTableActive } from '../item-power';
import { armBossArenas } from './arm-boss-arenas';
import { armEnemyPlaces } from './arm-enemy-places';
import { AS_IN_GAME, DROP_SPRITE } from './enemies.constants';
import type { EnemyTwists } from './enemies.type';

const tell = (name: string, ...args: readonly number[]): void => {
  getModule()?.ccall(name, null, args.map(() => 'number'), [...args]);
};

const armNumbers = ({ enemyNumbers }: EnemyTwists): void => {
  ENEMY_GROUPS.forEach(({ id }, at) => {
    tell('WasmSetEnemyHealth', at + 1, enemyNumbers?.health[id] ?? ORIGINAL_PERCENT);
    tell('WasmSetEnemyHarm', at + 1, enemyNumbers?.harm[id] ?? ORIGINAL_PERCENT);
  });
  const { blue = AS_IN_GAME, red = AS_IN_GAME } = enemyNumbers?.mail ?? {};
  tell('WasmSetHarmRules', blue, red, enemyNumbers?.mostHearts ?? 0);
};

const armDrops = (drops: SeedDrops | undefined): void =>
  DROP_PLACES.forEach(({ id }, list) => {
    const held = drops?.[id];
    for (let entry = 0; entry < DROPS_PER_LIST; entry += 1) {
      const drop = held?.drops?.[entry];
      tell('WasmSetDrop', list, entry, drop === undefined ? 0 : DROP_SPRITE[drop]);
    }
    tell('WasmSetDropChance', list, held?.chance ?? AS_IN_GAME);
  });

const armThieves = ({ thieves }: EnemyTwists): void => {
  const { rupees = AS_IN_GAME, bombs = 0, arrows = 0 } = thieves?.takes ?? {};
  tell('WasmSetThieves', thieves?.health ?? 0);
  tell('WasmSetThiefTakes', rupees, bombs, arrows);
};

const armEnemies = (twists: EnemyTwists): void => {
  armNumbers(twists);
  armDrops(twists.drops);
  armThieves(twists);
  armBossArenas(twists);
  armEnemyPlaces(twists.enemies);
  const { bossArenas, drops, enemies, enemyNumbers, thieves } = twists;
  setSeedTableActive('enemies', [bossArenas, drops, enemies, enemyNumbers, thieves].some((each) => each !== undefined));
};

export { armEnemies };
