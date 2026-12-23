/* @layer renderer-components @kind logic */
import { MENU_FORM, valueText } from '@rotp/languages';
import type { NameEntry } from '@rotp/languages';
import type { NameListRow, NameRowState } from '../names.type';
import type { NameRowsParams } from './name-rows.type';

const MENU_SHAPE = { form: MENU_FORM };
const BASE_SHAPE = {};

const stateOf = (problem: boolean, changed: boolean, uses: number): NameRowState => {
  if (problem) return 'problem';
  if (changed) return 'changed';
  return uses === 0 ? 'unused' : 'original';
};

const rowOf = (entry: NameEntry, params: NameRowsParams): NameListRow | null => {
  const { rules, used, problems } = params;
  const { declaration, baseline } = entry;
  const top = entry.layers[0]?.value;
  if (!top) return null;
  const value = valueText(top, BASE_SHAPE, rules);
  const before = baseline ? valueText(baseline, BASE_SHAPE, rules) : null;
  const slots = declaration.menuSlots.length;
  const menu = slots === 0 ? null : valueText(top, MENU_SHAPE, rules);
  const menuBefore = slots === 0 || !baseline ? null : valueText(baseline, MENU_SHAPE, rules);
  const lines = used[declaration.key] ?? 0;
  const changed = (before !== null && before !== value) || (menuBefore !== null && menuBefore !== menu);
  return {
    key: declaration.key,
    label: declaration.label,
    category: declaration.category,
    value,
    was: before !== null && before !== value ? before : null,
    menu,
    lines,
    slots,
    state: stateOf(problems.has(declaration.key), changed, lines + slots),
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
