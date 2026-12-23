/* @layer shared-game @kind logic */
import type { LanguageSet } from '../../types';
import { changedMenuText } from '../menu/changed-menu-text';
import { fitEntry } from './fit-entry';
import { fitMenuName } from './fit-menu-name';
import type { FitContext, FitResult } from './fit.type';

const menuResults = (ctx: FitContext): FitResult[] => {
  const results: FitResult[] = [];
  for (const entry of ctx.index.values()) {
    const text = changedMenuText(entry, ctx.rules);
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
