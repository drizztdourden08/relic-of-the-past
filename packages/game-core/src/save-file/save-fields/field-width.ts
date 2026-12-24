/* @layer bridge-wasm @kind logic */
import { BYTE_WIDTH, WORD_WIDTH } from './save-fields.constants';
import type { SaveField } from './save-field.type';

const fieldWidth = ({ kind, wide }: SaveField): number => (kind === 'u16' || wide ? WORD_WIDTH : BYTE_WIDTH);

export { fieldWidth };
