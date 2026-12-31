/* @layer packages @kind constants */
const KEY_WORDS = 'a small letter first, then letters, digits and `-`, 40 at most. Example: `"goal-count"`';
const SCRIPT_WORDS = 'the path of a `.js` file from the folder of the mod, with `/`. Letters, digits, `_` and `-` only. Example: `"app.js"` or `"pages/diary.js"`';
const VERSION_WORDS = 'three numbers with dots. Example: `"1.0.0"`';
const LABEL_WORDS = 'a key of `texts/en.json`, or the words themselves. The limit is for this field, not for the text in the file, but keep that near 60 letters too';
const COLOUR_WORDS = '`#` and six digits of 0 to 9 and a to f. Example: `"#58c4e8"`';

export { COLOUR_WORDS, KEY_WORDS, LABEL_WORDS, SCRIPT_WORDS, VERSION_WORDS };
