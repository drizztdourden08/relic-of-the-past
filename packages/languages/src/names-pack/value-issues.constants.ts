/* @layer shared-storage @kind constants */
import { MAX_NAME_GLYPHS } from './names-pack.constants';

const GENDERS: readonly unknown[] = ['m', 'f', 'n'];
const NUMBERS: readonly unknown[] = ['sg', 'pl'];
const BAD_TEXT = `empty, not text, or over ${MAX_NAME_GLYPHS} glyphs`;

export { BAD_TEXT, GENDERS, NUMBERS };
