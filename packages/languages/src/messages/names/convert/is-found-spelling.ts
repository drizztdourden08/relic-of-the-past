/* @layer shared-game @kind logic */
import type { FormId } from '../../variables/types';
import { isOtherSpelling } from '../grammar/is-other-spelling';
import { INFLECTED_FORM_PREFIX } from './convert.constants';

const isFoundSpelling = (form: FormId): boolean => isOtherSpelling(form) || form.startsWith(INFLECTED_FORM_PREFIX);

export { isFoundSpelling };
