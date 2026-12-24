/* @layer shared-hud @kind constants */
const GAME_ADVANCES: readonly (readonly [number, string])[] = [
  [3, '!Iil¡ÌÍìíİıĺļ'],
  [4, " ',.1;`ÎÏîïĮį"],
  [5, '":[]jr|ĪīĬĭĵľŀłŕŗř'],
  [7, '#$%&*+?@MQTVWXY^mvwxy~ÝÞßðýþÿĄąđĘęĦĸŢŤŦŲųŴŵŶŷŸ'],
  [8, 'ÆæďŉŒœ'],
];

const GAME_ADVANCE = 6;
const KANA_ADVANCE = 11;
const KANA_FONT_LATIN = /[0-9!?~]/;
const KANA_OR_KANJI = /[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]/;

export { GAME_ADVANCE, GAME_ADVANCES, KANA_ADVANCE, KANA_FONT_LATIN, KANA_OR_KANJI };
