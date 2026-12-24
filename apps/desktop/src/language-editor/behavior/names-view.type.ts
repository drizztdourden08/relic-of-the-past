/* @layer renderer-components @kind types */
import type { DialogueEntry, GlyphMetrics } from '@rotp/languages';
import type { LanguageEditorState } from '../language-editor.type';

type NamesViewParams = {
  editor: LanguageEditorState;
  dialogue: DialogueEntry[];
  metrics: GlyphMetrics | null;
};

export type { NamesViewParams };
