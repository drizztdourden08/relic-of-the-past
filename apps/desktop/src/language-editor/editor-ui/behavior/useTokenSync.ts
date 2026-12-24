/* @layer renderer-components @kind hook */
import { useEffect, useRef } from 'react';
import { linesOfTokens, linesToDoc } from '../editor-contract';
import { signatureOf } from '../tokens-signature';
import { caretAfterChange } from './caret-after-change';
import type { UseTokenSyncParams } from './token-sync.type';

const useTokenSync = (params: UseTokenSyncParams): void => {
  const { editor, tokens, emittedRef, metrics, glossary, onLines } = params;
  const signature = signatureOf(tokens);

  const synced = useRef(editor);
  const latest = useRef({ tokens, metrics, glossary, onLines });
  latest.current = { tokens, metrics, glossary, onLines };

  useEffect(() => {
    if (editor.isDestroyed) return;
    const isSameEditor = synced.current === editor;
    synced.current = editor;
    if (isSameEditor && signature === emittedRef.current) return;
    emittedRef.current = signature;

    const current = latest.current;
    const lines = linesOfTokens(current.tokens, current.metrics, current.glossary);
    const before = editor.state.doc;
    editor.commands.setContent(linesToDoc(lines), { emitUpdate: false });
    const { tr, doc } = editor.state;
    editor.view.dispatch(tr.setSelection(caretAfterChange(before, doc)));
    current.onLines(lines);
  }, [editor, signature]);
};

export { useTokenSync };
