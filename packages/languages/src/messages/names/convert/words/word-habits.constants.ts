/* @layer shared-game @kind constants */
import type { GrammarRules } from '../../grammar/grammar.type';
import type { WordHabits } from './word-habits.type';

const SPACED = { startsAfter: null, endsBefore: null };

const WORD_HABITS: Record<GrammarRules['language'], WordHabits> = {
  en: { ...SPACED, endings: /^e?s$/i, endingIsSure: true, capitalMarksName: true, lowerCaseNames: 'things' },
  de: { ...SPACED, endings: /^(?:e|s|es|n|en|er|ern|ns)$/i, endingIsSure: true, capitalMarksName: false, lowerCaseNames: 'never' },
  fr: { ...SPACED, endings: /^[sx]$/i, endingIsSure: true, capitalMarksName: true, lowerCaseNames: 'things' },
  ja: {
    endings: null, endingIsSure: false, capitalMarksName: false, lowerCaseNames: 'any',
    startsAfter: /(?:私達|アキ)$/, endsBefore: /^達/,
  },
  default: { ...SPACED, endings: /^(?:e?s|en)$/i, endingIsSure: false, capitalMarksName: false, lowerCaseNames: 'any' },
};

const SENTENCE_START = /(?:^|[.!?:"\u2026])\s*$/;

export { SENTENCE_START, WORD_HABITS };
