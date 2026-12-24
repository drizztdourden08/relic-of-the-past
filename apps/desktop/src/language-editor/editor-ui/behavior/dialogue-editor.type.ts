/* @layer renderer-components @kind types */
import type { Editor, Extensions } from '@tiptap/core';
import type { GlossaryTerm, GlyphMetrics, Token } from '@rotp/languages';

type UseDialogueEditorParams = {
  tokens: Token[];
  extensions: Extensions;
  metrics: GlyphMetrics;
  glossary: GlossaryTerm[];
  readOnly: boolean;
  onChange: (tokens: Token[]) => void;
  onUndo: () => void;
  onRedo: () => void;
};

type EditorCommandsParams = Pick<UseDialogueEditorParams, 'onUndo' | 'onRedo'> & { editor: Editor };

export type { EditorCommandsParams, UseDialogueEditorParams };
