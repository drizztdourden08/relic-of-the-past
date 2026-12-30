/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { ARENA_BOSSES, BOSS_ARENAS } from '@rotp/randomizer';
import { seedArenasNow } from '@app/game/record-text/arena-names';
import { AS_IN_GAME } from './enemies.constants';
import type { EnemyTwists } from './enemies.type';

const armBossArenas = ({ bossArenas }: EnemyTwists): void => {
  seedArenasNow.set(bossArenas);
  BOSS_ARENAS.forEach(({ id }, arena) => {
    const guest = bossArenas?.[id];
    const boss = guest === undefined ? AS_IN_GAME : ARENA_BOSSES.findIndex((each) => each.id === guest);
    getModule()?.ccall('WasmSetArenaBoss', 'number', ['number', 'number'], [arena, boss]);
  });
};

export { armBossArenas };
