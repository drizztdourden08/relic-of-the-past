/* @layer renderer-hud @kind constants */
const PLAIN = 'かきくけこさしすせそたちつてとはひふへほ';
const VOICED = 'がぎぐげござじずぜぞだぢづでどばびぶべぼ';
const HALF_PLAIN = 'はひふへほ';
const HALF_VOICED = 'ぱぴぷぺぽ';
const LARGE = 'あいうえおつやゆよ';
const SMALL = 'ぁぃぅぇぉっゃゅょ';

const pairs = (from: string, to: string): [string, string][] => [...from].map((sign, i) => [sign, to[i] ?? sign]);

const TO_VOICED: ReadonlyMap<string, string> = new Map(pairs(PLAIN, VOICED));
const TO_HALF_VOICED: ReadonlyMap<string, string> = new Map(pairs(HALF_PLAIN, HALF_VOICED));
const TO_SMALL: ReadonlyMap<string, string> = new Map(pairs(LARGE, SMALL));
const TO_PLAIN: ReadonlyMap<string, string> = new Map([
  ...pairs(VOICED, PLAIN), ...pairs(HALF_VOICED, HALF_PLAIN), ...pairs(SMALL, LARGE),
]);

const MARK_FORMS: ReadonlyMap<string, ReadonlyMap<string, string>> = new Map([
  ['voiced', TO_VOICED], ['half-voiced', TO_HALF_VOICED], ['small', TO_SMALL],
]);

export { MARK_FORMS, TO_PLAIN };
