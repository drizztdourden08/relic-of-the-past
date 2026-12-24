/* @layer bridge-wasm @kind constants */
const LINE_WIDTH_PX = 164;
const VISIBLE_ROWS = 3;
const FALLBACK_WIDTH_PX = 8;
const LETTER_OR_DIGIT = /[\p{L}\p{N}]/u;
const JAPANESE_BRACKET = '『';
const KANA = /[\p{Script=Hiragana}\p{Script=Katakana}]/u;

export { LINE_WIDTH_PX, VISIBLE_ROWS, FALLBACK_WIDTH_PX, LETTER_OR_DIGIT, JAPANESE_BRACKET, KANA };
