/* @layer shared-game @kind logic */
import type { FormId } from '../../../variables/types';
import { TEXT_SPELLING_PREFIX } from '../../grammar/grammar.constants';
import type { TextSpelling } from './text-spelling.type';

const printTextSpelling = ({ number, form, breakId }: TextSpelling): FormId => (
  `${TEXT_SPELLING_PREFIX}${number}${breakId === null ? '' : `-b${breakId}`}-${form}`
);

export { printTextSpelling };
