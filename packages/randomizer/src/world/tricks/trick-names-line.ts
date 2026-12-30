/* @layer shared-game @kind logic */
import { optionText } from '../options/option-text';
import { trickNameText } from './trick-name-text';
import type { LogicTrickId } from './trick-logic.type';

const trickNamesLine = (tricks: readonly LogicTrickId[]): string => tricks.map((trick) => optionText(trickNameText(trick))).join(', ');

export { trickNamesLine };
