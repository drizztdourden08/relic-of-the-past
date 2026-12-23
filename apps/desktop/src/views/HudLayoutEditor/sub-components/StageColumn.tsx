/* @layer renderer-components @kind component */
import { useState } from 'react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { useHudEditorViewStore } from '@app/stores/hud-editor-view-store';
import { useStageZoom } from '@app/hud-layout-editing/stage-view';
import { EditorStepStrip } from './EditorStepStrip';
import { StageViewport } from './StageViewport';
import { StageZoomBar } from './StageZoomBar';
import type { StageColumnProps } from './StageColumn.type';
import { useT } from '@drizztdourden08/brock-react';

const StageColumn = (props: StageColumnProps) => {
  const t = useT();
  const { editor } = props;
  const { placed, sample, ground, edits } = editor;
  const editorStep = useHudEditorViewStore((s) => s.editorStep);
  const setEditorStep = useHudEditorViewStore((s) => s.setEditorStep);
  const zoom = useStageZoom();
  const [showGrid, setShowGrid] = useState(true);

  return (
    <Box className="hud-editor__stage-column">
      <StageViewport
        placed={placed.all}
        sample={sample}
        ground={ground}
        doc={editor.layout}
        edits={edits}
        zoom={zoom}
        showGrid={showGrid}
      />
      <Text className="hud-editor__hint">
        {sample.live ? t('hud-editor:stage.sample-live') : t('hud-editor:stage.sample')}
      </Text>
      <Box className="hud-editor__stage-foot">
        <EditorStepStrip step={editorStep} onStepChange={setEditorStep} />
        <StageZoomBar zoom={zoom} showGrid={showGrid} onToggleGrid={() => setShowGrid((was) => !was)} />
      </Box>
    </Box>
  );
};

export { StageColumn };
