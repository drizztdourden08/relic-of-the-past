/* @layer renderer-components @kind component */
import { DialogueTab } from './DialogueTab';
import { TextPane } from './TextPane';
import { IssuesPane, NamesPane } from './names';
import type { EditorPanesProps } from './EditorPanes.type';

const EditorPanes = (props: EditorPanesProps) => {
  const { tab, readOnly, editor, dialogue, names, text, onOpenEntry } = props;

  if (tab === 'dialogue') {
    return <DialogueTab {...dialogue} readOnly={readOnly} onChangeStructureMode={editor.setStructureMode} />;
  }
  if (tab === 'names') {
    return (
      <NamesPane
        view={names}
        readOnly={readOnly}
        terms={editor.terms}
        metrics={dialogue.metrics}
        sheet={dialogue.sheet}
      />
    );
  }
  if (tab === 'text') {
    return <TextPane text={text} readOnly={readOnly} />;
  }
  if (tab === 'issues') {
    return <IssuesPane check={names.check} report={names.report} onOpen={onOpenEntry} />;
  }
  return null;
};

export { EditorPanes };
