/* @layer shared-game @kind logic */
import { getDungeon } from '@rotp/game-data';
import { BOSS_ARENAS } from '../../../boss-arenas';
import { arenaDefeat } from './arena-defeat';
import { bossDefeatOf } from './boss-defeat-of';
import type { DungeonId } from '@rotp/game-data';
import type { Rule } from '../../../world.type';

const dungeonBossDefeat = (dungeonId: DungeonId): Rule => {
  const arena = BOSS_ARENAS.find(({ dungeon }) => dungeon === dungeonId);
  if (arena !== undefined) return arenaDefeat(arena);
  const boss = getDungeon(dungeonId).bossActorId;
  if (boss === undefined) throw new Error(`no boss for dungeon: ${dungeonId}`);
  return bossDefeatOf(boss);
};

export { dungeonBossDefeat };
