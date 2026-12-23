/* @layer renderer-components @kind component */
import { useState } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { useHudEditorViewStore } from '@app/stores/hud-editor-view-store';
import { useNodeMarks } from '@app/hud-layout-editing/node-marks';
import { useStageZoom } from '@app/hud-layout-editing/stage-view';
import { EditorStepStrip } from './EditorStepStrip';
import { PreviewBar } from './PreviewBar';
import { StageTrouble } from './StageTrouble';
import { StageViewport } from './StageViewport';
import { StageZoomBar } from './StageZoomBar';
import type { StageColumnProps } from './StageColumn.type';

const StageColumn = (props: StageColumnProps) => {
  const { editor } = props;
  const { placed, own, words, sample, menu, preview, ground, setGround, edits, root, trouble, layout, jump } = editor;
  const { hidden } = useNodeMarks(root.doc);
  const editorStep = useHudEditorViewStore((s) => s.editorStep);
  const setEditorStep = useHudEditorViewStore((s) => s.setEditorStep);
  const zoom = useStageZoom();
  const [showGrid, setShowGrid] = useState(true);

  return (
    <Box className="hud-editor__stage-column">
      <PreviewBar preview={preview} ground={ground} onGroundChange={setGround} />
      <StageViewport
        placed={own}
        drawn={(preview.sample.isMenuOpen ? placed.rest : placed.all).filter((entry) => !hidden.isOn(entry.id))}
        sample={sample}
        words={words}
        menu={menu}
        ground={ground}
        doc={root.doc}
        edits={edits}
        zoom={zoom}
        showGrid={showGrid}
        onResize={preview.setWidth}
      >
        {trouble && <StageTrouble trouble={trouble} layout={layout} onJump={jump} />}
      </StageViewport>
      <Box className="hud-editor__stage-foot">
        <EditorStepStrip step={editorStep} onStepChange={setEditorStep} />
        <StageZoomBar zoom={zoom} showGrid={showGrid} onToggleGrid={() => setShowGrid((was) => !was)} />
      </Box>
    </Box>
  );
};

export { StageColumn };
