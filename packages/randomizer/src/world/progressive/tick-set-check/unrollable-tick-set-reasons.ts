/* @layer shared-game @kind logic */
import { optionText } from '../../options/option-text';
import { tickedIndexesOf } from '../progressive-reach';
import { REQUIRED_RUNGS } from './tick-set-check.constants';
import type { PartialOptionValues } from '../../options.type';
import type { ProgressiveSetting } from '../progressive.type';

const unrollableTickSetReasons = (setting: ProgressiveSetting, values: PartialOptionValues = {}): readonly string[] =>
  REQUIRED_RUNGS
    .filter(({ family, from, asked }) => asked?.(values) !== false && !tickedIndexesOf(setting, family).some((index) => index >= from))
    .map(({ reason }) => optionText(reason));

export { unrollableTickSetReasons };
