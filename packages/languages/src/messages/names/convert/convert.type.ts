/* @layer shared-game @kind types */
import type { LanguageSet, RefCasing } from '../../types';
import type { FormId } from '../../variables/types';
import type { BreakId } from '../resolve/text-spelling';
import type { WordHabits } from './words';

type MatchReason = 'case' | 'inflected' | 'shared-word' | 'split-by-break';

type BrokenText = { breakId: BreakId; head: string; tail: string; afterIndex: number };

type NameMatch = {
  id: string;
  entryId: number;
  tokenIndex: number;
  at: number;
  text: string;
  key: string;
  form: FormId;
  casing?: RefCasing;
  broken?: BrokenText;
  confidence: 'sure' | 'check';
  reason?: MatchReason;
};

type ConversionPlan = { setId: string; matches: NameMatch[]; accept: Record<string, boolean> };

type SearchPhrase = {
  key: string;
  form: FormId;
  text: string;
  nameAt: number;
  spellings: ReadonlySet<string>;
  severalWords: boolean;
  everydayWord: boolean;
  properName: boolean;
};

type NameSearch = { phrases: SearchPhrase[]; habits: WordHabits };

type MatchVerdict = Pick<NameMatch, 'confidence' | 'reason'>;

type ConversionResult = { set: LanguageSet; applied: NameMatch[]; skipped: NameMatch[] };

export type { ConversionPlan, ConversionResult, MatchReason, MatchVerdict, NameMatch, NameSearch, SearchPhrase };
