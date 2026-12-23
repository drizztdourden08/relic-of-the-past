/* @layer renderer-components @kind logic */
import { applyConversion, nameCatalog, planConversion } from '@rotp/languages';
import type { Token } from '@rotp/languages';
import type { OriginalLineParams } from './original-lines.type';

const originalLine = ({ set, entryId, tokens }: OriginalLineParams): Token[] => {
  const usesNames = set.dialogue.some((entry) => entry.tokens.some((token) => token.t === 'ref'));
  if (!usesNames) return tokens;

  const one = { ...set, dialogue: [{ id: entryId, tokens }] };
  const { set: converted, applied } = applyConversion(one, planConversion(one, nameCatalog.all()));
  const known = new Set((set.nameVariables ?? []).map((row) => row.key));
  if (!applied.every((match) => known.has(match.key))) return tokens;
  return converted.dialogue[0]?.tokens ?? tokens;
};

export { originalLine };
