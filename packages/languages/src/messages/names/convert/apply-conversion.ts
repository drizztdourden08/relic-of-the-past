/* @layer shared-game @kind logic */
import type { LanguageSet, Token } from '../../types';
import { nameCatalog } from '../catalog/name-catalog';
import type { GrammarRules } from '../grammar/grammar.type';
import { rulesFor } from '../grammar/rules-for';
import { valueText } from '../resolve/value-text';
import type { ConversionPlan, ConversionResult, NameMatch } from './convert.type';
import { ensureRow } from './ensure-row';
import type { NameRows } from './name-rows.type';
import { replaceMatch } from './replace-match';
import { rowsOf } from './rows-of';
import { setForm } from './set-form';

const rightToLeft = (a: NameMatch, b: NameMatch): number => (b.tokenIndex - a.tokenIndex) || (b.at - a.at);

const printsAs = (match: NameMatch, rows: NameRows, set: LanguageSet, rules: GrammarRules): boolean => {
  const row = ensureRow(rows, set, rows.get(match.key) ?? nameCatalog.find(match.key));
  if (!row) return false;
  if (match.reason === 'inflected' && row.value.forms?.[match.form] === undefined) return true;
  return valueText(row.authored ?? row.value, match, rules) === match.text;
};

const applyConversion = (set: LanguageSet, plan: ConversionPlan): ConversionResult => {
  const rules = rulesFor(set.base);
  const rows = rowsOf(set);
  const applied: NameMatch[] = [];
  const skipped: NameMatch[] = [];
  const accepted = plan.matches.filter((match) => plan.accept[match.id] === true);

  const dialogue = set.dialogue.map((entry) => {
    const mine = accepted.filter((match) => match.entryId === entry.id).sort(rightToLeft);
    if (mine.length === 0) return entry;
    const tokens: Token[] = [...entry.tokens];
    for (const match of mine) {
      const done = printsAs(match, rows, set, rules) && replaceMatch(tokens, match);
      const row = rows.get(match.key);
      if (done && row && match.reason === 'inflected') setForm(row, match.form, match.text);
      (done ? applied : skipped).push(match);
    }
    return { ...entry, tokens };
  });

  const used = new Set(applied.map((match) => match.key));
  const before = new Set((set.nameVariables ?? []).map((row) => row.key));
  const kept = [...rows.values()].filter((row) => used.has(row.key) || before.has(row.key));
  return { set: { ...set, dialogue, nameVariables: kept }, applied, skipped };
};

export { applyConversion };
