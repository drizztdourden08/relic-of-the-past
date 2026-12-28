/* @layer shared-game @kind logic */
import { closestLetters } from '../fit/closest-letters';
import { menuReader } from '../fit/menu-reader';
import type { GrammarRules } from '../grammar/grammar.type';
import type { NameEntry } from '../resolve/name-index.type';
import { valueText } from '../resolve/value-text';
import { MENU_SHAPE } from './changed-menu-text.constants';

const fullMenuText = (entry: NameEntry, rules: GrammarRules): string | null => {
  const value = entry.layers[0]?.value;
  if (!value || entry.declaration.menuSlots.length === 0) return null;
  const text = valueText(value, MENU_SHAPE, rules).normalize('NFC');
  const before = entry.baseline ? valueText(entry.baseline, MENU_SHAPE, rules).normalize('NFC') : null;
  return text === before || closestLetters(text, menuReader) === before ? null : text;
};

export { fullMenuText };
