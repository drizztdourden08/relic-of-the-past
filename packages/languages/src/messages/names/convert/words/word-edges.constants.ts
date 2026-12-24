/* @layer shared-game @kind constants */
const LETTER = /\p{L}|\p{N}/u;
const KATAKANA = /\p{Script=Katakana}|\u30fc/u;
const HIRAGANA = /\p{Script=Hiragana}/u;
const HAN = /\p{Script=Han}/u;

export { HAN, HIRAGANA, KATAKANA, LETTER };
