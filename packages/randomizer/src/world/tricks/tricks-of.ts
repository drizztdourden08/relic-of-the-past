/* @layer shared-game @kind logic */
import { settingOfValues } from '../setting-pattern';
import { TRICK_BLOCK } from './trick-block.constants';
import { tricksOfSetting } from './tricks-of-setting';
import type { PartialOptionValues } from '../options.type';

const tricksOf = (values: PartialOptionValues): readonly string[] | undefined => {
  const tricks = tricksOfSetting(settingOfValues(TRICK_BLOCK, values));
  return tricks.length > 0 ? tricks : undefined;
};

export { tricksOf };
