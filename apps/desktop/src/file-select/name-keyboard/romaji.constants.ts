/* @layer renderer-hud @kind constants */
const VOWELS = 'aiueo';

const SYLLABLE_ROWS: Readonly<Record<string, string>> = {
  '': 'あいうえお', k: 'かきくけこ', g: 'がぎぐげご', s: 'さしすせそ', z: 'ざじずぜぞ', t: 'たちつてと', d: 'だぢづでど',
  n: 'なにぬねの', h: 'はひふへほ', b: 'ばびぶべぼ', p: 'ぱぴぷぺぽ', m: 'まみむめも', r: 'らりるれろ', x: 'ぁぃぅぇぉ', l: 'ぁぃぅぇぉ',
};

const GLIDE_STARTS: Readonly<Record<string, string>> = {
  ky: 'き', gy: 'ぎ', sy: 'し', sh: 'し', zy: 'じ', jy: 'じ', j: 'じ', ty: 'ち', ch: 'ち', cy: 'ち', dy: 'ぢ', ny: 'に', hy: 'ひ',
  by: 'び', py: 'ぴ', my: 'み', ry: 'り',
};

const GLIDES: Readonly<Record<string, string>> = { a: 'ゃ', u: 'ゅ', o: 'ょ', e: 'ぇ' };

const OTHER_SYLLABLES: Readonly<Record<string, string>> = {
  ya: 'や', yu: 'ゆ', yo: 'よ', wa: 'わ', wo: 'を', shi: 'し', chi: 'ち', tsu: 'つ', fu: 'ふ', ji: 'じ', 'n\'': 'ん', nn: 'ん', '-': 'ー',
  fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ', xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ', lya: 'ゃ', lyu: 'ゅ', lyo: 'ょ', xtu: 'っ', ltu: 'っ', xtsu: 'っ',
  ltsu: 'っ',
};

const SYLLABLES: ReadonlyMap<string, string> = new Map([
  ...Object.entries(SYLLABLE_ROWS).flatMap(([start, row]) => [...VOWELS].map((vowel, i): [string, string] => [`${start}${vowel}`, row[i] ?? ''])),
  ...Object.entries(GLIDE_STARTS).flatMap(([start, sign]) => Object.entries(GLIDES).map(([vowel, small]): [string, string] => [`${start}${vowel}`, `${sign}${small}`])),
  ...Object.entries(OTHER_SYLLABLES),
]);

const SYLLABLE_STARTS: ReadonlySet<string> = new Set([...SYLLABLES.keys()].flatMap((syllable) => [...syllable].map((_, i) => syllable.slice(0, i)).slice(1)));

const NASAL = 'ん';
const DOUBLED = 'っ';
const ROMAJI_KEY = /^[a-z'-]$/;

export { DOUBLED, NASAL, ROMAJI_KEY, SYLLABLES, SYLLABLE_STARTS, VOWELS };
