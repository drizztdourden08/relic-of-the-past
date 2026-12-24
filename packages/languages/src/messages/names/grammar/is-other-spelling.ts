/* @layer shared-game @kind logic */
import type { FormId } from '../../variables/types';
import { OTHER_SPELLING_PREFIX } from './grammar.constants';

const isOtherSpelling = (form: FormId): boolean => form.startsWith(OTHER_SPELLING_PREFIX);

export { isOtherSpelling };
