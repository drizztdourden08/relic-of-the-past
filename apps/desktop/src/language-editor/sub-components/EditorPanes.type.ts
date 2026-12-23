/* @layer renderer-components @kind types */
import type { useDialogueView } from '../behavior/useDialogueView';
import type { TextGroupsState } from '../behavior/text-groups.type';
import type { LanguageEditorState } from '../language-editor.type';
import type { NamesView } from './names/names-pane.type';

type EditorPanesProps = {
  tab: string;
  readOnly: boolean;
  editor: LanguageEditorState;
  dialogue: ReturnType<typeof useDialogueView>['tabProps'];
  names: NamesView;
  text: TextGroupsState;
  onOpenEntry: (entryId: number) => void;
};

export type { EditorPanesProps };
