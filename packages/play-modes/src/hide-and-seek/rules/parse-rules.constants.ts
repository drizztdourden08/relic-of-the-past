/* @layer package @kind constants */
import type { RoundCount } from './hide-rules.type';

const CLUES_FIELD = 'picture.clues';
const SIZES_FIELD = 'picture.sizes';
const ROUND_KINDS: readonly RoundCount['kind'][] = ['count', 'everybody', 'points'];

export { CLUES_FIELD, ROUND_KINDS, SIZES_FIELD };
