/* @layer shared-asset-extraction @kind constants */
import { KANA_CHARSET, SPACE_CHAR } from './japanese-charset.constants';
import { KANJI_CHARSET } from './japanese-kanji.constants';

const JAPANESE_DRAWN_CHARS: ReadonlySet<string> = new Set([...KANA_CHARSET, ...KANJI_CHARSET, SPACE_CHAR]);

export { JAPANESE_DRAWN_CHARS };
