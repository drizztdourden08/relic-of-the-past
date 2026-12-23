/* @layer renderer-components @kind hook */
import { exprOf, isFormulaText, stepsAsNumber } from '@app/hud-layout-editing/value-text';
import { keyIntentOf } from './key-intent-of';
import { useFormulaMenu } from './useFormulaMenu';
import { useValueEditing } from './useValueEditing';
import type { UseValueInputParams } from './useValueInput.type';

const useValueInput = (params: UseValueInputParams) => {
  const editing = useValueEditing(params);
  const {
    inputRef, draft, text, focused, menuOpen, prefix,
    setDraft, setFocused, setMenuOpen, setPrefix, commit, handleChange, stepBy,
  } = editing;
  const menu = useFormulaMenu(editing);
  const formula = isFormulaText(text);

  const handleKeyDown = (key: string, prevent: () => void, stride = 1): void => {
    const intent = keyIntentOf(key, menuOpen, text);
    if (intent === 'none') return;
    if (intent === 'cancel') { setDraft(null); setPrefix(''); }
    if (intent === 'commit') { commit(text); setMenuOpen(false); }
    if (intent === 'up') stepBy(stride);
    if (intent === 'down') stepBy(-stride);
    prevent();
  };

  const handleBlur = (): void => {
    setFocused(false);
    if (menuOpen || draft === null) return;
    commit(draft);
  };

  return {
    ...menu,
    inputRef,
    text,
    expr: formula ? exprOf(text) : null,
    dirty: draft !== null,
    focused,
    formula,
    menuOpen,
    prefix,
    canStep: stepsAsNumber(text),
    handleBlur,
    handleChange,
    handleFocus: () => setFocused(true),
    handleKeyDown,
    stepBy,
  };
};

export { useValueInput };
