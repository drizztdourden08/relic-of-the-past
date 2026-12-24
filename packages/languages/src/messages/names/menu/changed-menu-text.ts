/* @layer shared-game @kind logic */
import { closestLetters } from '../fit/closest-letters';
import { menuReader } from '../fit/menu-reader';
import type { GrammarRules } from '../grammar/grammar.type';
import type { NameEntry } from '../resolve/name-index.type';
import { valueText } from '../resolve/value-text';
import { MENU_SHAPE } from './changed-menu-text.constants';

const changedMenuText = (entry: NameEntry, rules: GrammarRules): string | null => {
  const value = entry.layers[0]?.value;
  if (!value || entry.declaration.menuSlots.length === 0) return null;
  const text = valueText(value, MENU_SHAPE, rules);
  const before = entry.baseline ? valueText(entry.baseline, MENU_SHAPE, rules) : null;
  if (text === before) return null;
  const written = closestLetters(text, menuReader);
  return written === before ? null : written;
};

export { changedMenuText };
