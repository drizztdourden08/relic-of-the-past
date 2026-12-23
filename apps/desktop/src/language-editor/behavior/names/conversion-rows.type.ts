/* @layer renderer-components @kind types */
import type { SetNames } from '@rotp/design/packs';
import type { DialogueEntry, MatchReason, NameMatch } from '@rotp/languages';

type ConversionRowsParams = {
  matches: NameMatch[];
  dialogue: DialogueEntry[];
  accept: Record<string, boolean>;
  forms: Record<string, string>;
  reasons: Record<MatchReason, string>;
  lineLabel: (entryId: number) => string;
};

type ConversionGroupsParams = ConversionRowsParams & {
  names: SetNames;
};

type MatchContext = { before: string; found: string; after: string };

export type { ConversionGroupsParams, ConversionRowsParams, MatchContext };
