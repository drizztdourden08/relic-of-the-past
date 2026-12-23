/* @layer renderer-components @kind hook */
import type { DialogueEntry, GlyphMetrics } from '@rotp/languages';
import type { LanguageEditorState } from '../language-editor.type';
import {
  useConversion, useIssueRows, useNameEditor, useNamePreview, useNameUses, useNamesTab, useSetIssues,
  useSetSnapshot,
} from './names';

type NamesViewParams = {
  editor: LanguageEditorState;
  dialogue: DialogueEntry[];
  metrics: GlyphMetrics | null;
};

const useNamesView = (params: NamesViewParams) => {
  const { editor, dialogue, metrics } = params;
  const { set, names, terms, issues, apply } = editor;
  const uses = useNameUses(dialogue);
  const check = useSetIssues({ set, names, metrics, terms, issues });
  const snapshot = useSetSnapshot(set, apply);
  const list = useNamesTab({ names, uses, problems: check.problems, apply });
  const name = useNameEditor({ nameKey: list.selectedKey, names, metrics, apply, snapshot });
  const preview = useNamePreview({ nameKey: list.selectedKey, dialogue, uses, names, metrics, terms });
  const conversion = useConversion({ set, names, snapshot });
  const report = useIssueRows(issues, check.fits, names);

  return { uses, check, snapshot, list, name, preview, conversion, report };
};

export { useNamesView };
export type { NamesViewParams };
