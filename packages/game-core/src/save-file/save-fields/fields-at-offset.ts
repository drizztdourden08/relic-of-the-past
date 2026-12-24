/* @layer bridge-wasm @kind logic */
import { fieldsByOffset } from './fields-by-offset';
import { NO_FIELDS } from './save-fields.constants';
import type { SaveField } from './save-field.type';

const fieldsAtOffset = (offset: number): readonly SaveField[] => fieldsByOffset().get(offset) ?? NO_FIELDS;

export { fieldsAtOffset };
