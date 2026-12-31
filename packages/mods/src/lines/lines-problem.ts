/* @layer packages @kind logic */
import { japaneseSpelling, lackingLetters } from '@rotp/game-core/drawn-letters';
import type { ModProblem } from '../manifest/mod-problem.type';
import type { LinesOfLanguage, ModLines } from '../read/read-mod.type';
import { BASE_LANGUAGE } from '../text/mod-text.constants';
import { fileOfLines } from './file-of-lines';
import { JAPANESE } from './mod-lines.constants';

const strangerIn = (language: string, lines: LinesOfLanguage, base: LinesOfLanguage): ModProblem | null => {
  const line = Object.keys(lines).find((key) => !Object.hasOwn(base, key));
  return line === undefined ? null : { kind: 'bad-lines', file: fileOfLines(language), detail: line };
};

const lackingIn = (language: string, lines: LinesOfLanguage): ModProblem | null => {
  for (const [line, pages] of Object.entries(lines)) {
    const letters = lackingLetters(pages.join(' '), language);
    if (letters.length > 0) return { kind: 'letters', file: fileOfLines(language), line, letters: letters.join(' ') };
  }
  return null;
};

const lackingInJapanese = (base: LinesOfLanguage, japanese: LinesOfLanguage): ModProblem | null => {
  for (const [line, pages] of Object.entries(base)) {
    const letters = Object.hasOwn(japanese, line) ? [] : lackingLetters(japaneseSpelling(pages.join(' ')), JAPANESE);
    if (letters.length > 0) return { kind: 'letters-japanese', line, letters: letters.join(' ') };
  }
  return null;
};

const linesProblem = (all: ModLines): ModProblem | null => {
  const base = all[BASE_LANGUAGE] ?? {};
  for (const [language, lines] of Object.entries(all)) {
    const problem = strangerIn(language, lines, base) ?? lackingIn(language, lines);
    if (problem !== null) return problem;
  }
  return lackingInJapanese(base, all[JAPANESE] ?? {});
};

export { linesProblem };
