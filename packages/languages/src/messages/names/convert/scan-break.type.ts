/* @layer shared-game @kind types */
import type { Token } from '../../types';
import type { NameMatch } from './convert.type';

type PhraseSplit = { head: string; tail: string };

type NameSplit = { match: NameMatch; tailLength: number };

type BreakToken = Extract<Token, { t: 'break' }>;

type BreakSite = { entryId: number; tokenIndex: number; before: string; after: string; token: BreakToken };

export type { BreakSite, NameSplit, PhraseSplit };
