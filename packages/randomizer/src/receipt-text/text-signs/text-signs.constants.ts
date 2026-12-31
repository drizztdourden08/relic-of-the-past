/* @layer shared-game @kind constants */
import type { TextSigns } from './text-signs.type';

const LATIN_SIGNS: TextSigns = { before: ': ', between: ', ' };

const JAPANESE_SIGNS: TextSigns = { before: ' ', between: '、' };

export { JAPANESE_SIGNS, LATIN_SIGNS };
