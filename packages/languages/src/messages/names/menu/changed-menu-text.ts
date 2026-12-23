/* @layer shared-game @kind logic */
import { MENU_FORM } from '../grammar/grammar.constants';
import type { GrammarRules } from '../grammar/grammar.type';
import type { NameEntry } from '../resolve/name-index.type';
import { valueText } from '../resolve/value-text';

const MENU_SHAPE = { form: MENU_FORM };

const changedMenuText = (entry: NameEntry, rules: GrammarRules): string | null => {
  const value = entry.layers[0]?.value;
  if (!value || entry.declaration.menuSlots.length === 0) return null;
  const text = valueText(value, MENU_SHAPE, rules);
  const before = entry.baseline ? valueText(entry.baseline, MENU_SHAPE, rules) : null;
  return text === before ? null : text;
};

export { changedMenuText };
