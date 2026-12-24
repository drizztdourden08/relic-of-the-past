/* @layer shared-game @kind logic */
import type { LanguageSet, Token } from '../../types';
import { nameCatalog } from '../catalog/name-catalog';
import { rulesFor } from '../grammar/rules-for';
import { canReplace } from './can-replace';
import type { ConversionPlan, ConversionResult, NameMatch } from './convert.type';
import { ensureRow } from './ensure-row';
import { refOfMatch } from './ref-of-match';
import { replaceMatch } from './replace-match';
import { rowsOf } from './rows-of';

const rightToLeft = (a: NameMatch, b: NameMatch): number => (b.tokenIndex - a.tokenIndex) || (b.at - a.at);

const byEntry = (plan: ConversionPlan): Map<number, NameMatch[]> => {
  const groups = new Map<number, NameMatch[]>();
  for (const match of plan.matches) {
    if (plan.accept[match.id] !== true) continue;
    const group = groups.get(match.entryId);
    if (group) group.push(match);
    else groups.set(match.entryId, [match]);
  }
  return groups;
};

const applyConversion = (set: LanguageSet, plan: ConversionPlan): ConversionResult => {
  const rules = rulesFor(set.base);
  const rows = rowsOf(set);
  const accepted = byEntry(plan);
  const applied: NameMatch[] = [];
  const skipped: NameMatch[] = [];

  const dialogue = set.dialogue.map((entry) => {
    const mine = accepted.get(entry.id)?.sort(rightToLeft);
    if (!mine) return entry;
    const tokens: Token[] = [...entry.tokens];
    for (const match of mine) {
      const row = canReplace(tokens, match) ? ensureRow(rows, set, rows.get(match.key) ?? nameCatalog.find(match.key)) : null;
      if (row) replaceMatch(tokens, match, refOfMatch(row, match, rules));
      (row ? applied : skipped).push(match);
    }
    return { ...entry, tokens };
  });

  const used = new Set(applied.map((match) => match.key));
  const before = new Set((set.nameVariables ?? []).map((row) => row.key));
  const kept = [...rows.values()].filter((row) => used.has(row.key) || before.has(row.key));
  return { set: { ...set, dialogue, nameVariables: kept }, applied, skipped };
};

export { applyConversion };
