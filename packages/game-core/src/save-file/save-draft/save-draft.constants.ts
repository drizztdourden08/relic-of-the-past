/* @layer bridge-wasm @kind constants */
import { fieldKey } from '../save-fields/field-key';
import type { SettleLinks } from './save-draft.type';

const NO_LINKS: SettleLinks = () => [];

const OUT_OF_RANGE = 'out-of-range';
const CLEAR_LABEL_KEY = fieldKey('save-studio-changes:change.clear');

export { CLEAR_LABEL_KEY, NO_LINKS, OUT_OF_RANGE };
