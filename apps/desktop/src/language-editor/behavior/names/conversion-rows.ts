/* @layer renderer-components @kind logic */
import { BASE_FORM, printRef } from '@rotp/languages';
import type { DialogueEntry, MatchReason, NameMatch } from '@rotp/languages';
import type { ConversionRow } from '@rotp/design/packs';
import { CONTEXT_GLYPHS } from './names.constants';

type ConversionRowsParams = {
  matches: NameMatch[];
  dialogue: DialogueEntry[];
  accept: Record<string, boolean>;
  forms: Record<string, string>;
  reasons: Record<MatchReason, string>;
  lineLabel: (entryId: number) => string;
};

const contextOf = (entry: DialogueEntry | undefined, match: NameMatch): { before: string; after: string } => {
  const token = entry?.tokens[match.tokenIndex];
  if (token?.t !== 'text') return { before: '', after: '' };
  return {
    before: token.v.slice(Math.max(0, match.at - CONTEXT_GLYPHS), match.at),
    after: token.v.slice(match.at + match.text.length, match.at + match.text.length + CONTEXT_GLYPHS),
  };
};

const conversionRowsOf = (params: ConversionRowsParams): ConversionRow[] => {
  const { matches, dialogue, accept, forms, reasons, lineLabel } = params;
  const entries = new Map(dialogue.map((entry) => [entry.id, entry]));
  return matches.map((match) => {
    const form = forms[match.id] ?? match.form;
    return {
      id: match.id,
      line: lineLabel(match.entryId),
      ...contextOf(entries.get(match.entryId), match),
      found: match.text,
      becomes: printRef({
        key: match.key,
        ...(form === BASE_FORM ? {} : { form }),
        ...(match.casing === undefined ? {} : { casing: match.casing }),
      }),
      reason: match.reason === undefined ? null : reasons[match.reason],
      form,
      sure: match.confidence === 'sure',
      accepted: accept[match.id] === true,
    };
  });
};

export { conversionRowsOf };
export type { ConversionRowsParams };
