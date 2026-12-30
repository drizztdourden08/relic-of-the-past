/* @layer renderer-app @kind logic */
import { ARENA_BOSSES, BOSS_ARENAS } from '@rotp/randomizer';
import { textOf } from '@app/shell/text-bridge';
import { hasMetBoss } from './has-met-boss';
import { seedArenasNow } from './seed-arenas-now';
import type { ArenaId } from './arena-names.type';

const metBossName = (arena: ArenaId): string | undefined => {
  if (!hasMetBoss(arena)) return undefined;
  const standing = seedArenasNow.get()?.[arena] ?? BOSS_ARENAS.find(({ id }) => id === arena)?.usual;
  const boss = ARENA_BOSSES.find(({ id }) => id === standing);
  return boss === undefined ? undefined : textOf(boss.label);
};

export { metBossName };
