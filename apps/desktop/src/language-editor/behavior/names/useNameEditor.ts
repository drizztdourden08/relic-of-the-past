/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { inlineName } from '@rotp/languages';
import type { NameGrammar, NameValue } from '@rotp/languages';
import { withNameReset, withNameValue } from '../language-set-edits';
import { isNameChanged } from './is-name-changed';
import { INLINE_REASON, NO_GRAMMAR } from './name-editor.constants';
import { nameEntryOf } from './name-entry-of';
import type { NameEditorParams } from './names.type';
import { useNameFields } from './useNameFields';
import { useNameWriter } from './useNameWriter';
import { withGrammar } from './with-grammar';

const useNameEditor = (params: NameEditorParams) => {
  const { nameKey, names, reader, drafts, apply, snapshot } = params;
  const { index, rules } = names;
  const { entry, value, declaration } = nameEntryOf(index, nameKey);
  const { dropAll } = drafts;

  const store = useCallback((next: (from: NameValue) => NameValue) => {
    if (!declaration || !value) return;
    apply((from) => withNameValue(from, declaration, next(value)));
  }, [apply, declaration, value]);

  const { setBase, setMenu, setForm } = useNameWriter({ entry, reader, drafts, store });
  const setGrammar = useCallback((grammar: NameGrammar) => store((from) => withGrammar(from, grammar)), [store]);

  const reset = useCallback(() => {
    if (nameKey === null) return;
    dropAll(nameKey);
    apply((from) => withNameReset(from, nameKey));
  }, [apply, dropAll, nameKey]);

  const { change } = snapshot;
  const inline = useCallback(async () => {
    if (nameKey !== null) await change(INLINE_REASON, (from) => inlineName(from, nameKey));
  }, [change, nameKey]);

  const { waiting, ...fields } = useNameFields({ nameKey, entry, value, declaration, rules, reader, drafts });

  return {
    entry, declaration, grammar: value?.grammar ?? NO_GRAMMAR, facts: rules.facts, ...fields,
    canReset: waiting || isNameChanged(entry, value),
    removable: entry !== null && entry.baseline === null && entry.layers[0]?.source.from === 'set',
    setBase, setGrammar, setMenu, setForm, reset, inline,
  };
};

export { useNameEditor };
