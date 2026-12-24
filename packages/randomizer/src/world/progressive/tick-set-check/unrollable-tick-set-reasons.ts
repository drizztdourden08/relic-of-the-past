/* @layer shared-game @kind logic */
import { optionText } from '../../options/option-text';
import { tickedIndexesOf } from '../progressive-reach';
import { REQUIRED_RUNGS } from './tick-set-check.constants';
import type { ProgressiveSetting } from '../progressive.type';

const unrollableTickSetReasons = (setting: ProgressiveSetting): readonly string[] =>
  REQUIRED_RUNGS
    .filter(({ family, from }) => !tickedIndexesOf(setting, family).some((index) => index >= from))
    .map(({ reason }) => optionText(reason));

export { unrollableTickSetReasons };
