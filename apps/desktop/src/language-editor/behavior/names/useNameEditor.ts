/* @layer renderer-components @kind hook */
import { useCallback, useMemo } from 'react';
import { BASE_FORM, MENU_FORM, checkGlyphs, fitMenuName, inlineName, valueText } from '@rotp/languages';
import type { NameGrammar, NameValue } from '@rotp/languages';
import type { NameFormRow } from '@rotp/design/packs';
import { withNameReset, withNameValue } from '../language-set-edits';
import { withBase, withForm, withGrammar, withoutForm } from './name-value-edits';
import type { NameEditorParams } from './names.type';

const BASE_SHAPE = {};
const MENU_SHAPE = { form: MENU_FORM };
const NO_GRAMMAR: NameGrammar = {};
const NO_FORMS: NameFormRow[] = [];
const INLINE_REASON = 'inline';

/* Live checks cover the edited name only. The whole-set report follows on its own timer. */
const useNameEditor = (params: NameEditorParams) => {
  const { nameKey, names, metrics, apply, snapshot } = params;
  const { index, rules } = names;
  const entry = nameKey === null ? null : (index.get(nameKey) ?? null);
  const value = entry?.layers[0]?.value ?? null;
  const declaration = entry?.declaration ?? null;

  const store = useCallback((next: (from: NameValue) => NameValue) => {
    if (!declaration || !value) return;
    apply((from) => withNameValue(from, declaration, next(value)));
  }, [apply, declaration, value]);

  const setBase = useCallback((text: string) => store((from) => withBase(from, text)), [store]);
  const setGrammar = useCallback((grammar: NameGrammar) => store((from) => withGrammar(from, grammar)), [store]);
  const setMenu = useCallback((text: string) => store((from) => withForm(from, MENU_FORM, text)), [store]);
  const setForm = useCallback((id: string, text: string) => store((from) => withForm(from, id, text)), [store]);

  const reset = useCallback(() => {
    if (nameKey !== null) apply((from) => withNameReset(from, nameKey));
  }, [apply, nameKey]);

  const { change } = snapshot;
  const inline = useCallback(async () => {
    if (nameKey !== null) await change(INLINE_REASON, (from) => inlineName(from, nameKey));
  }, [change, nameKey]);

  const forms = useMemo<NameFormRow[]>(() => {
    if (!value) return NO_FORMS;
    return rules.forms
      .filter((spec) => spec.id !== BASE_FORM && spec.id !== MENU_FORM)
      .map((spec) => ({
        id: spec.id,
        label: spec.label,
        derived: valueText(withoutForm(value, spec.id), { form: spec.id }, rules),
        override: value.forms?.[spec.id] ?? null,
      }));
  }, [value, rules]);

  const base = value ? valueText(value, BASE_SHAPE, rules) : '';
  const hasMenu = (declaration?.menuSlots.length ?? 0) > 0;
  const menu = value && hasMenu ? valueText(value, MENU_SHAPE, rules) : null;
  const strangers = useMemo(() => (metrics ? checkGlyphs(base, metrics) : []), [base, metrics]);
  const menuFit = useMemo(() => (menu === null ? null : fitMenuName(menu)), [menu]);
  const changed = entry !== null && value !== null && entry.baseline !== null
    && JSON.stringify(entry.baseline) !== JSON.stringify(value);

  return {
    entry, declaration, base, grammar: value?.grammar ?? NO_GRAMMAR, facts: rules.facts, menu, forms,
    strangers, menuFit, canReset: changed, removable: entry !== null && entry.baseline === null,
    setBase, setGrammar, setMenu, setForm, reset, inline,
  };
};

export { useNameEditor };
