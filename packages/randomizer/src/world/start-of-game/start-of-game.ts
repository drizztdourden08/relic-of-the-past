/* @layer shared-game @kind logic */
import { settingOfValues } from '../setting-pattern';
import { START_BLOCK } from './start-block.constants';
import type { PartialOptionValues } from '../options.type';

const startOfGame = (values: PartialOptionValues): { openStart: boolean; uncleHoldsWeapon: boolean } => {
  const { mode, uncle } = settingOfValues(START_BLOCK, values).common;
  const openStart = mode === 'open';
  return { openStart, uncleHoldsWeapon: !openStart || uncle === 'weapon' };
};

export { startOfGame };
