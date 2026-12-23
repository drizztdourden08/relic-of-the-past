/* @layer renderer-components @kind types */
import type { LanguageSet, Token } from '@rotp/languages';

type OriginalLineParams = {
  set: LanguageSet;
  entryId: number;
  tokens: Token[];
};

type OriginalTexts = {
  base: string;
  lines: ReadonlyMap<number, Token[]>;
};

type OriginalLookup = (entryId: number) => Token[] | null;

export type { OriginalLineParams, OriginalLookup, OriginalTexts };
