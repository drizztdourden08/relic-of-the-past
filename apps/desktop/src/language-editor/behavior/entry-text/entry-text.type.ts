/* @layer renderer-components @kind types */
import type { DialogueEntry, GlossaryTerm, GlyphMetrics, Token } from '@rotp/languages';
import type { LayoutLookup, SetNames } from '@rotp/design/packs';

type EntryTextParams = {
  names: SetNames;
  shown: SetNames;
  metrics: GlyphMetrics | null;
  terms: GlossaryTerm[];
};

type FittedText = {
  measured: Token[];
  start: Token[];
  read: Token[];
};

type EntryText = LayoutLookup & {
  startOf: (entry: DialogueEntry) => Token[];
  readOf: (tokens: Token[]) => Token[];
};

export type { EntryText, EntryTextParams, FittedText };
