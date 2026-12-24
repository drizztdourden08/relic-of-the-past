/* @layer renderer-components @kind component */
import { sameTokens } from '../behavior/line-work';
import { useLineActions } from '../behavior/useLineActions';
import { NameReaderContext } from '../editor-ui/name-reader-context';
import { EntryEditor } from './EntryEditor';
import type { LineEditorProps } from './LineEditor.type';

const LineEditor = (props: LineEditorProps) => {
  const {
    entry, work, rows, cfg, glossary, variables, metrics, sheet, text,
    lines, originalOf, structureMode, readOnly, onChangeStructureMode,
  } = props;
  const actions = useLineActions({ entry, lines, originalOf });

  const tokens = work.tokens ?? text.startOf(entry);
  const original = originalOf(entry.id);
  const canReset = original !== null && !sameTokens(original, work.tokens ?? entry.tokens);

  return (
    <NameReaderContext.Provider value={text.readOf}>
      <EntryEditor
        tokens={tokens}
        rows={rows}
        cfg={cfg}
        glossary={glossary}
        variables={variables}
        metrics={metrics}
        sheet={sheet}
        structureMode={structureMode}
        dirty={work.tokens !== null}
        readOnly={readOnly}
        canUndo={work.past.length > 0}
        canRedo={work.future.length > 0}
        canReset={canReset}
        onChangeStructureMode={onChangeStructureMode}
        {...actions}
      />
    </NameReaderContext.Provider>
  );
};

export { LineEditor };
