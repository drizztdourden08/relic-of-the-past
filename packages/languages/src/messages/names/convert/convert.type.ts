/* @layer shared-game @kind types */
import type { LanguageSet, RefCasing } from '../../types';
import type { FormId } from '../../variables/types';

type MatchReason = 'case' | 'inside-word' | 'inflected' | 'shared-word' | 'split-by-break';

type NameMatch = {
  id: string;
  entryId: number;
  tokenIndex: number;
  at: number;
  text: string;
  key: string;
  form: FormId;
  casing?: RefCasing;
  confidence: 'sure' | 'check';
  reason?: MatchReason;
};

type ConversionPlan = { setId: string; matches: NameMatch[]; accept: Record<string, boolean> };

type SearchPhrase = { key: string; form: FormId; text: string; everydayWord: boolean };

type MatchVerdict = Pick<NameMatch, 'confidence' | 'reason'>;

type ConversionResult = { set: LanguageSet; applied: NameMatch[]; skipped: NameMatch[] };

export type { ConversionPlan, ConversionResult, MatchReason, MatchVerdict, NameMatch, SearchPhrase };
