/* @layer shared-game @kind logic */
import type { FormId } from '../../../variables/types';
import { TEXT_SPELLING_PREFIX } from '../../grammar/grammar.constants';
import type { TextSpelling } from './text-spelling.type';

const printTextSpelling = ({ number, form, row }: TextSpelling): FormId => (
  `${TEXT_SPELLING_PREFIX}${number}${row === null ? '' : `-b${row}`}-${form}`
);

export { printTextSpelling };
