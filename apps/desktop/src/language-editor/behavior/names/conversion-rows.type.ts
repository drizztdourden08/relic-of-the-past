/* @layer renderer-components @kind types */
import type { DialogueEntry, MatchReason, NameMatch } from '@rotp/languages';

type ConversionRowsParams = {
  matches: NameMatch[];
  dialogue: DialogueEntry[];
  accept: Record<string, boolean>;
  forms: Record<string, string>;
  reasons: Record<MatchReason, string>;
  lineLabel: (entryId: number) => string;
};

export type { ConversionRowsParams };
