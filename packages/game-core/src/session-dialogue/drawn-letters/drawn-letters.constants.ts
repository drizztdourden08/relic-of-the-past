/* @layer shared-game @kind constants */
const JAPANESE_SPELLING: ReadonlyMap<string, string> = new Map([
  ['.', '。'], [',', '、'], [';', '、'], [':', '、'], ['-', 'ー'], ['–', 'ー'], ['—', 'ー'], ['(', ' '], [')', ' '], ['/', ' '],
  ['¿', ''], ['¡', ''],
  ["'", ''], ['"', ''], ['‘', ''], ['’', ''], ['“', ''], ['”', ''], ['„', ''], ['«', ''], ['»', ''],
]);

const LETTER_WIDTH_PX = 8;

export { JAPANESE_SPELLING, LETTER_WIDTH_PX };
