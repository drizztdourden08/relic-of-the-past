/* @layer renderer-components @kind logic */
import { valueText, withoutBreakCodes } from '@rotp/languages';
import type { GrammarRules, NameEntry } from '@rotp/languages';
import type { NameListRow, NameRowState } from '../names.type';
import { BASE_SHAPE, MENU_SHAPE } from './name-rows-of.constants';
import type { NameRowFacts, NameRowsParams, NameTexts } from './name-rows.type';

const stateOf = ({ problem, absent, changed, uses }: NameRowFacts): NameRowState => {
  if (problem) return 'problem';
  if (absent) return 'absent';
  if (changed) return 'changed';
  return uses === 0 ? 'unused' : 'original';
};

const textsOf = (entry: NameEntry, rules: GrammarRules): NameTexts | null => {
  const { declaration, baseline } = entry;
  const top = entry.layers[0]?.value;
  if (!top) return null;
  const hasMenu = declaration.menuSlots.length > 0;
  return {
    value: withoutBreakCodes(valueText(top, BASE_SHAPE, rules)),
    before: baseline ? withoutBreakCodes(valueText(baseline, BASE_SHAPE, rules)) : null,
    menu: hasMenu ? withoutBreakCodes(valueText(top, MENU_SHAPE, rules)) : null,
    menuBefore: hasMenu && baseline ? withoutBreakCodes(valueText(baseline, MENU_SHAPE, rules)) : null,
  };
};

const differs = (before: string | null, after: string | null): boolean => before !== null && before !== after;

const rowOf = (entry: NameEntry, params: NameRowsParams): NameListRow | null => {
  const { rules, used, problems, found } = params;
  const { declaration, baseline } = entry;
  const texts = textsOf(entry, rules);
  if (!texts) return null;
  const { value, before, menu, menuBefore } = texts;
  const slots = declaration.menuSlots.length;
  const lines = used[declaration.key] ?? 0;
  const changed = differs(before, value) || differs(menuBefore, menu);
  const absent = baseline !== null && lines === 0 && found !== null && !found.has(declaration.key);
  return {
    key: declaration.key,
    label: declaration.label,
    category: declaration.category,
    value,
    was: differs(before, value) ? before : null,
    menu,
    lines,
    slots,
    state: stateOf({ problem: problems.has(declaration.key), absent, changed, uses: lines + slots }),
  };
};

const nameRowsOf = (params: NameRowsParams): NameListRow[] => {
  const rows: NameListRow[] = [];
  for (const entry of params.index.values()) {
    const row = rowOf(entry, params);
    if (row) rows.push(row);
  }
  return rows;
};

export { nameRowsOf };
