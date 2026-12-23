/* @layer shared-game @kind constants */
const ACCENTS = /\p{M}/gu;

const PLAIN_LETTERS: Readonly<Record<string, string>> = {
  æ: 'ae', Æ: 'Ae', œ: 'oe', Œ: 'Oe', ß: 'ss', ø: 'o', Ø: 'O', ł: 'l', Ł: 'L', đ: 'd',
  Đ: 'D', ð: 'd', Ð: 'D', þ: 'th', Þ: 'Th', ı: 'i',
};

export { ACCENTS, PLAIN_LETTERS };
