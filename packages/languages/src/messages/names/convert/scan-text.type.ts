/* @layer shared-game @kind types */
import type { Span } from '../../variables/types';
import type { SearchPhrase } from './convert.type';
import type { WordHabits } from './words';

type Claim = Span & { key: string };

type Site = { entryId: number; tokenIndex: number };

type MatchInput = {
  site: Site;
  run: string;
  at: number;
  phrase: SearchPhrase;
  habits: WordHabits;
  claims: Claim[];
};

export type { Claim, MatchInput, Site };
