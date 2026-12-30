/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { settingOfPlace } from '../setting-pattern';
import { ARENA_BOSSES } from './arena-bosses.constants';
import { BOSS_ARENAS } from './boss-arenas.constants';
import { hasNoDrawnArena } from './has-no-drawn-arena';
import { refusalOf } from './refusal-of';
import type { BlockSetting } from '../setting-pattern';

const refusedPairs = (setting: BlockSetting) => BOSS_ARENAS.flatMap((arena) => {
  const asked = settingOfPlace(setting, arena.id)['boss'];
  const boss = ARENA_BOSSES.find(({ id }) => id === asked);
  const reason = boss === undefined ? undefined : refusalOf(arena, boss.id);
  return boss === undefined || reason === undefined ? [] : [{ arena, boss, reason }];
});

const arenaProblem = (setting: BlockSetting): Text | null => {
  const [refused] = setting.shared ? [] : refusedPairs(setting);
  if (refused !== undefined) {
    const { arena, boss, reason } = refused;
    return msg('randomizer-world:block.boss-shuffle.problem.refused', {
      reason, get boss() { return optionText(boss.label); }, get place() { return optionText(arena.label); },
    });
  }
  const { joins } = setting.common;
  const isEmpty = Array.isArray(joins) && joins.length === 0;
  return isEmpty && !hasNoDrawnArena(setting) ? msg('randomizer-world:block.boss-shuffle.problem.nobody') : null;
};

export { arenaProblem };
