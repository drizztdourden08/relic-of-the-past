/* @layer shared-game @kind logic */
import type { FormId } from '../../../variables/types';
import { TEXT_SPELLING_PREFIX } from '../../grammar/grammar.constants';

const isTextSpelling = (form: FormId): boolean => form.startsWith(TEXT_SPELLING_PREFIX);

export { isTextSpelling };
