/* @layer packages @kind logic */
import { japaneseSpelling } from '@rotp/game-core/drawn-letters';
import type { ModLines } from '../read/read-mod.type';
import { BASE_LANGUAGE } from '../text/mod-text.constants';
import type { SaidLines } from './lines-for.type';
import { JAPANESE } from './mod-lines.constants';

const linesFor = (lines: ModLines, { languages, inJapanese }: SaidLines): [key: string, pages: readonly string[]][] => {
  const order = inJapanese ? [JAPANESE] : languages.filter((language) => language !== JAPANESE);
  return Object.entries(lines[BASE_LANGUAGE] ?? {}).map(([key, base]) => {
    const own = order.map((language) => lines[language]?.[key]).find((pages) => pages !== undefined);
    return [key, own ?? (inJapanese ? base.map(japaneseSpelling) : base)];
  });
};

export { linesFor };
