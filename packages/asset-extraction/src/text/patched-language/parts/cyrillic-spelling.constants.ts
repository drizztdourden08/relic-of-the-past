/* @layer shared-asset-extraction @kind constants */
const DIGIT_LETTERS: readonly (readonly [RegExp, string])[] = [
  [/6(?=\p{Script=Cyrillic})|(?<=\p{Script=Cyrillic})6/gu, 'б'],
  [/4(?=\p{Script=Cyrillic})/gu, 'Ч'],
  [/0(?=\p{Script=Cyrillic})|(?<=[А-ЯЁ])0/gu, 'О'],
  [/(?<![0-9])0(?= [а-яё])/gu, 'О'],
  [/3(?=\p{Script=Cyrillic})|(?<=[А-ЯЁ])3/gu, 'З'],
];

const BUTTON_AFTER_WORD = /(кнопк\p{Script=Cyrillic}*(?: |\[[23]\])+)([АВХ])(?!\p{Script=Cyrillic})/gu;

const BUTTON_OF_LETTER: ReadonlyMap<string, string> = new Map([['А', '[A]'], ['В', '[B]'], ['Х', '[X]']]);

const LATIN_Y = /(?<!\[)Y(?!\])/g;

export { BUTTON_AFTER_WORD, BUTTON_OF_LETTER, DIGIT_LETTERS, LATIN_Y };
