/* @layer bridge-wasm @kind logic */
import { fieldsAtOffset } from './fields-at-offset';
import type { SaveField } from './save-field.type';

const fieldAtOffset = (offset: number): SaveField | null => fieldsAtOffset(offset)[0] ?? null;

export { fieldAtOffset };
