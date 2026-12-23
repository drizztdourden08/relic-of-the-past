/* @layer shared-game @kind logic */
import type { LanguageSet } from '../../types';
import { MENU_FORM } from '../grammar/grammar.constants';
import type { NameEntry } from '../resolve/name-index.type';
import { valueText } from '../resolve/value-text';
import { fitEntry } from './fit-entry';
import { fitMenuName } from './fit-menu-name';
import type { FitContext, FitResult } from './fit.type';

const MENU_SHAPE = { form: MENU_FORM };

const changedMenuText = (entry: NameEntry, ctx: FitContext): string | null => {
  const value = entry.layers[0]?.value;
  if (!value || entry.declaration.menuSlots.length === 0) return null;
  const text = valueText(value, MENU_SHAPE, ctx.rules);
  const before = entry.baseline ? valueText(entry.baseline, MENU_SHAPE, ctx.rules) : null;
  return text === before ? null : text;
};

const menuResults = (ctx: FitContext): FitResult[] => {
  const results: FitResult[] = [];
  for (const entry of ctx.index.values()) {
    const text = changedMenuText(entry, ctx);
    if (text === null) continue;
    const { status, detail } = fitMenuName(text);
    for (const menuSlot of entry.declaration.menuSlots) {
      results.push({
        where: { menuSlot }, status, names: [entry.declaration.key], ...(detail === undefined ? {} : { detail }),
      });
    }
  }
  return results;
};

const fitSet = (set: LanguageSet, ctx: FitContext): FitResult[] => [
  ...set.dialogue
    .map((entry) => fitEntry({ ...ctx, entryId: entry.id, tokens: entry.tokens }))
    .filter((fit) => fit.changed)
    .map((fit) => fit.result),
  ...menuResults(ctx),
];

export { fitSet };
