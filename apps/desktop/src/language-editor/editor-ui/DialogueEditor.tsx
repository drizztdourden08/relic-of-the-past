/* @layer renderer-components @kind component */
import { useEffect, useMemo } from 'react';
import { EditorContent } from '@tiptap/react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { DialogueLineView } from '@rotp/languages';
import { updateEditorRuntime } from '../editor/editor-runtime';
import { EditorToolbar } from './EditorToolbar';
import { useDialogueEditor } from './behavior/useDialogueEditor';
import { useEditorExtensions } from './behavior/useEditorExtensions';
import { useUndoKeys } from './behavior/useUndoKeys';
import { EMPTY_METRICS } from './DialogueEditor.constants';
import type { DialogueEditorProps } from './DialogueEditor.type';
import type { GlyphFont } from './editor-ui.type';
import { langOfConfig } from './lang-of-config';
import './DialogueEditor.css';

const statusOf = (t: I18n['t'], lines: DialogueLineView[], caretLine: number | null): { text: string; over: boolean } => {
  const line = caretLine === null ? undefined : lines[caretLine];
  if (line === undefined) {
    const boxes = lines.filter((l) => l.endsBox).length + (lines.length > 0 ? 1 : 0);
    return { text: t('language-editor:editor.status.boxes', { count: boxes }), over: false };
  }
  const values = { box: line.box + 1, row: line.row, px: Math.abs(line.freePx) };
  return line.freePx < 0
    ? { text: t('language-editor:editor.status.over', values), over: true }
    : { text: t('language-editor:editor.status.left', values), over: false };
};

const DialogueEditor = (props: DialogueEditorProps) => {
  const {
    tokens, cfg, glossary, variables, metrics, sheet, structureMode, canUndo, canRedo,
    readOnly = false, onChange, onUndo, onRedo, onChangeStructureMode,
  } = props;

  const t = useT();
  const font = useMemo<GlyphFont>(() => ({ sheet, metrics }), [sheet, metrics]);
  const extensions = useEditorExtensions(cfg, font);

  useEffect(() => { updateEditorRuntime({ mode: structureMode }); }, [structureMode]);

  const { editor, caretLine, insertTokens, lines, doUndo, doRedo, endBoxHere } = useDialogueEditor({
    tokens, extensions, metrics: metrics ?? EMPTY_METRICS, glossary, readOnly, onChange, onUndo, onRedo,
  });
  const handleKeyDown = useUndoKeys({ disabled: readOnly, onUndo: doUndo, onRedo: doRedo });

  const status = useMemo(() => statusOf(t, lines, caretLine), [t, lines, caretLine]);

  return (
    <Box
      lang={langOfConfig(cfg)}
      className={`dialogue-editor${readOnly ? ' dialogue-editor--read-only' : ''}`}
      onKeyDown={handleKeyDown}
    >
      <EditorToolbar
        cfg={cfg}
        variables={variables}
        font={font}
        settingsTokens={tokens}
        structureMode={structureMode}
        canUndo={canUndo}
        canRedo={canRedo}
        disabled={readOnly}
        onUndo={doUndo}
        onRedo={doRedo}
        onInsert={insertTokens}
        onEndBox={endBoxHere}
        onChangeSettings={onChange}
        onChangeStructureMode={onChangeStructureMode}
      />
      <Box className="dialogue-editor__body">
        <EditorContent className="dialogue-editor__surface game-text" editor={editor} />
      </Box>
      <Box className="dialogue-editor__status">
        <Text as="span" className={status.over ? 'dialogue-editor__status--over' : undefined}>
          {status.text}
        </Text>
      </Box>
    </Box>
  );
};

export { DialogueEditor };
