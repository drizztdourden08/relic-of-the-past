/* @layer shared-game @kind constants */
const EVERYDAY_WORD_KEYS: ReadonlySet<string> = new Set([
  'bow', 'hammer', 'lamp', 'shovel', 'map', 'compass', 'bottle', 'bee', 'cape', 'blind', 'crystal',
]);

const MAX_SUFFIX_LETTERS = 3;

const INFLECTED_FORM_PREFIX = 'x-';

export { EVERYDAY_WORD_KEYS, INFLECTED_FORM_PREFIX, MAX_SUFFIX_LETTERS };
