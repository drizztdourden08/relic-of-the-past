/* @layer shared-game @kind logic */
import { optionText } from '../options/option-text';
import { trickNameText } from './trick-name-text';

const trickNamesLine = (tricks: readonly string[]): string => tricks.map((trick) => optionText(trickNameText(trick))).join(', ');

export { trickNamesLine };
