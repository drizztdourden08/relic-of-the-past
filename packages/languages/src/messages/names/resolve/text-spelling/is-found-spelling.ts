/* @layer shared-game @kind logic */
import type { FormId } from '../../../variables/types';
import { isOtherSpelling } from '../../grammar/is-other-spelling';
import { isTextSpelling } from './is-text-spelling';

const isFoundSpelling = (form: FormId): boolean => isOtherSpelling(form) || isTextSpelling(form);

export { isFoundSpelling };
