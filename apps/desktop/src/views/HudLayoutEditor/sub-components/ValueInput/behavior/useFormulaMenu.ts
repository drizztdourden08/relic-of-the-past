/* @layer renderer-components @kind hook */
import { withFormulaMarker } from '@app/hud-layout-editing/value-text';
import { spliceSnippet } from './splice-snippet';
import type { UseFormulaMenuParams } from './useFormulaMenu.type';

const useFormulaMenu = (params: UseFormulaMenuParams) => {
  const { inputRef, draft, text, prefix, setDraft, setMenuOpen, setPrefix, commit, put } = params;

  const insert = (snippet: string, select?: string): void => {
    const caret = inputRef.current?.selectionStart ?? text.length;
    const { next, from, to } = spliceSnippet({ text, caret, prefix, snippet, select });
    setMenuOpen(false);
    setPrefix('');
    setDraft(next);
    requestAnimationFrame(() => {
      const target = inputRef.current;
      if (!target) return;
      target.focus();
      target.setSelectionRange(from, to);
    });
  };

  const startFormula = (): void => {
    put(withFormulaMarker(text));
    setMenuOpen(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const openMenu = (): void => {
    setPrefix('');
    setMenuOpen(true);
  };

  const closeMenu = (): void => {
    setMenuOpen(false);
    if (draft !== null && document.activeElement !== inputRef.current) commit(draft);
  };

  return { closeMenu, insert, openMenu, startFormula };
};

export { useFormulaMenu };
