/* @layer shared-game @kind logic */
import { BOSS_RULES } from './bosses.constants';
import type { ActorId } from '@rotp/game-data';
import type { Rule } from '../../../world.type';

const bossDefeatOf = (boss: ActorId): Rule => {
  const rule = BOSS_RULES.get(boss);
  if (rule === undefined) throw new Error(`no defeat rule for boss: ${boss}`);
  return rule;
};

export { bossDefeatOf };
