/* @layer shared-game @kind logic */
import { settingOfValues } from '../setting-pattern';
import { withoutHarmfulTricks } from '../one-hit';
import { TRICK_BLOCK } from './trick-block.constants';
import { tricksOfSetting } from './tricks-of-setting';
import { withoutFairyTricks } from './without-fairy-tricks';
import type { PartialOptionValues } from '../options.type';
import type { LogicTrickId } from './trick-logic.type';

const tricksOf = (values: PartialOptionValues): readonly LogicTrickId[] | undefined => {
  const asked = tricksOfSetting(settingOfValues(TRICK_BLOCK, values));
  const tricks = withoutFairyTricks(withoutHarmfulTricks(asked, values), values);
  return tricks.length > 0 ? tricks : undefined;
};

export { tricksOf };
