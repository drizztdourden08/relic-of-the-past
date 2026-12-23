/* @layer shared-game @kind constants */
import type { GrammarRules } from '../../grammar/grammar.type';
import type { WordHabits } from './word-habits.type';

const SPACED = { startsAfter: null, endsBefore: null };

const WORD_HABITS: Record<GrammarRules['language'], WordHabits> = {
  en: { ...SPACED, endings: /^e?s$/i, endingIsSure: true, capitalMarksName: true },
  de: { ...SPACED, endings: /^(?:e|s|es|n|en|er|ern|ns)$/i, endingIsSure: true, capitalMarksName: false },
  fr: { ...SPACED, endings: /^(?:s|x|es)$/i, endingIsSure: true, capitalMarksName: true },
  ja: { endings: null, endingIsSure: false, capitalMarksName: false, startsAfter: /(?:私達|アキ)$/, endsBefore: /^達/ },
  default: { ...SPACED, endings: /^\p{L}{1,3}$/u, endingIsSure: false, capitalMarksName: false },
};

const SENTENCE_START = /(?:^|[.!?:"\u2026])\s*$/;

export { SENTENCE_START, WORD_HABITS };
