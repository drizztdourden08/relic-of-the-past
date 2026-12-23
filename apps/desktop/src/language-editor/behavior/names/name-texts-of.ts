/* @layer renderer-components @kind logic */
import { valueText } from '@rotp/languages';
import type { GrammarRules, NameDeclaration, NameValue } from '@rotp/languages';
import { BASE_SHAPE, MENU_SHAPE } from './name-editor.constants';

const nameTextsOf = (value: NameValue | null, declaration: NameDeclaration | null, rules: GrammarRules) => {
  const base = value ? valueText(value, BASE_SHAPE, rules) : '';
  const hasMenu = (declaration?.menuSlots.length ?? 0) > 0;
  const menu = value && hasMenu ? valueText(value, MENU_SHAPE, rules) : null;
  return { base, menu };
};

export { nameTextsOf };
