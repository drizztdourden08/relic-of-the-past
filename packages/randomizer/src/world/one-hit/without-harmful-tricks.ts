/* @layer shared-game @kind logic */
import { settingOfValues } from '../setting-pattern';
import { HARMFUL_IN_DUNGEONS, HARMFUL_OUTDOORS } from './harmful-tricks.constants';
import { ONE_HIT_BLOCK } from './one-hit-block.constants';
import type { PartialOptionValues } from '../options.type';
import type { LogicTrickId } from '../tricks/trick-logic.type';

const harmfulWhere = (where: string): readonly LogicTrickId[] => {
  if (where === 'everywhere') return [...HARMFUL_IN_DUNGEONS, ...HARMFUL_OUTDOORS];
  return where === 'dungeons' ? HARMFUL_IN_DUNGEONS : [];
};

const withoutHarmfulTricks = (tricks: readonly LogicTrickId[], values: PartialOptionValues): readonly LogicTrickId[] => {
  const harmful = harmfulWhere(settingOfValues(ONE_HIT_BLOCK, values).common.where);
  return tricks.filter((trick) => !harmful.includes(trick));
};

export { withoutHarmfulTricks };
