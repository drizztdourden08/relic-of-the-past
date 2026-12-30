/* @layer shared-game @kind logic */
import { settingOfValues } from '../setting-pattern';
import { ONE_HIT_BLOCK } from './one-hit-block.constants';
import { HARMFUL_TRICKS } from './harmful-tricks.constants';
import type { PartialOptionValues } from '../options.type';
import type { LogicTrickId } from '../tricks/trick-logic.type';

const withoutHarmfulTricks = (tricks: readonly LogicTrickId[], values: PartialOptionValues): readonly LogicTrickId[] => {
  const { where } = settingOfValues(ONE_HIT_BLOCK, values).common;
  return where === 'everywhere' || where === 'dungeons' ? tricks.filter((trick) => !HARMFUL_TRICKS.has(trick)) : tricks;
};

export { withoutHarmfulTricks };
