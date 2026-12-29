/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { drawRange, settingOfValues } from '../setting-pattern';
import { GOAL_BLOCK } from './goal-block.constants';
import { BOSSES_IN, GOAL_CONDITIONS } from './goal-numbers.constants';
import type { PartialOptionValues } from '../options.type';
import type { SettingRange } from '../setting-pattern';
import type { BossWorld, SeedGoal } from './goal.type';

const bossWorldOf = (value: string): BossWorld => (value === 'light' || value === 'dark' ? value : 'all');

const goalOfSeed = (seed: string, values: PartialOptionValues): SeedGoal | undefined => {
  const common = settingOfValues(GOAL_BLOCK, values).common;
  const ticked = GOAL_CONDITIONS.filter((condition) => common.conditions.includes(condition));
  if (ticked.length === 0 || (ticked.length === 1 && ticked[0] === 'ganon')) return undefined;
  const draw = (part: string, range: SettingRange): number => drawRange(createRng(`${seed}:goal:${part}`), range);
  const bossWorld = bossWorldOf(common.bosses_of);
  return {
    conditions: ticked,
    needs: common.fulfil === 'some' ? Math.min(draw('some', common.some), ticked.length) : ticked.length,
    pieces: draw('needed', common.needed),
    crystals: draw('crystals', common.crystals),
    pendants: draw('pendants', common.pendants),
    bosses: Math.min(draw('bosses', common.bosses), BOSSES_IN[bossWorld]),
    bossWorld,
    end: common.end === 'sage' ? 'sage' : 'at-once',
    isCounted: common.counter,
  };
};

export { goalOfSeed };
