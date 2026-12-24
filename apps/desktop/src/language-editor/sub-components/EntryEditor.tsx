/* @layer renderer-components @kind component */
import { Box, Text, Button } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { DialogueEditor } from '../editor-ui';
import { overflowReason } from './overflow-reason';
import type { EntryEditorProps } from './EntryEditor.type';
import './EntryEditor.css';

const EntryEditor = (props: EntryEditorProps) => {
  const {
    tokens, rows, cfg, glossary, variables, metrics, sheet, structureMode, dirty, readOnly = false,
    canUndo, canRedo, canReset, onChangeTokens, onUndo, onRedo, onReset, onSave, onCancel, onChangeStructureMode,
  } = props;

  const t = useT();
  const blocked = overflowReason(t, rows);

  return (
    <Box className="entry-editor">
      <DialogueEditor
        tokens={tokens}
        cfg={cfg}
        glossary={glossary}
        variables={variables}
        metrics={metrics}
        sheet={sheet}
        structureMode={structureMode}
        readOnly={readOnly}
        canUndo={canUndo}
        canRedo={canRedo}
        onChange={onChangeTokens}
        onUndo={onUndo}
        onRedo={onRedo}
        onChangeStructureMode={onChangeStructureMode}
      />

      {blocked && (
        <Text className="entry-editor__blocked" variant="caption" role="status">{blocked}</Text>
      )}

      <Box className="entry-editor__actions">
        {!readOnly && (
          <Button className="entry-editor__reset" variant="ghost" size="sm" disabled={!canReset} onClick={onReset}>
            {t('language-editor:entry.reset')}
          </Button>
        )}
        {!readOnly && <Button size="sm" disabled={Boolean(blocked) || !dirty} onClick={onSave}>{t('language-editor:entry.save')}</Button>}
        <Button variant="ghost" size="sm" onClick={onCancel}>{readOnly ? t('language-editor:entry.close') : t('language-editor:entry.cancel')}</Button>
      </Box>
    </Box>
  );
};

export { EntryEditor };
