/* @layer renderer-components @kind logic */
import { BASE_FORM, isFoundSpelling, printRef } from '@rotp/languages';
import type { ConversionRow } from '@rotp/design/packs';
import type { ConversionRowsParams } from './conversion-rows.type';
import { matchContext } from './match-context';

const conversionRowsOf = (params: ConversionRowsParams): ConversionRow[] => {
  const { matches, dialogue, accept, forms, reasons, lineLabel } = params;
  const entries = new Map(dialogue.map((entry) => [entry.id, entry]));
  return matches.map((match) => {
    const chosen = forms[match.id] ?? match.form;
    const form = isFoundSpelling(chosen) ? BASE_FORM : chosen;
    return {
      id: match.id,
      line: lineLabel(match.entryId),
      ...matchContext(entries.get(match.entryId), match),
      becomes: printRef({
        t: 'ref',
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
