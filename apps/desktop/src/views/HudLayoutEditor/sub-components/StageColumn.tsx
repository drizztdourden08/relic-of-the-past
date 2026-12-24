/* @layer renderer-components @kind component */
import { useMemo, useState } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { useHudEditorViewStore } from '@app/stores/hud-editor-view-store';
import { shownEntriesOf } from '@app/hud-layout-editing/hidden-part';
import { useNodeMarks } from '@app/hud-layout-editing/node-marks';
import { useStageZoom } from '@app/hud-layout-editing/stage-view';
import { EditorStepStrip } from './EditorStepStrip';
import { PartBar } from './PartBar';
import { PreviewBar } from './PreviewBar';
import { StageMessages } from './StageMessages';
import { StageViewport } from './StageViewport';
import { StageZoomBar } from './StageZoomBar';
import type { StageColumnProps } from './StageColumn.type';

const StageColumn = (props: StageColumnProps) => {
  const { editor } = props;
  const { placed, own, words, sample, menu, preview, ground, setGround, edits, root, shownParts, partView } = editor;
  const { opened, stage, jumpFromStage } = partView;
  const { hidden } = useNodeMarks(root.doc);
  const editorStep = useHudEditorViewStore((s) => s.editorStep);
  const setEditorStep = useHudEditorViewStore((s) => s.setEditorStep);
  const zoom = useStageZoom();
  const { kept } = shownParts;
  const shown = useMemo(() => shownEntriesOf(placed.all, kept), [kept, placed.all]);
  const [showGrid, setShowGrid] = useState(true);

  return (
    <Box className="hud-editor__stage-column">
      <PreviewBar preview={preview} ground={ground} onGroundChange={setGround} />
      {opened && <PartBar editor={editor} opened={opened} />}
      <StageViewport
        placed={own}
        drawn={(preview.sample.isMenuOpen ? placed.rest : placed.all).filter((entry) => !hidden.isOn(entry.id))}
        shown={shown}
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
        <StageMessages
          hiddenPart={editor.hiddenPart}
          jump={jumpFromStage}
          layout={stage.layout}
          preview={preview}
          shownParts={shownParts}
          trouble={editor.trouble}
        />
      </StageViewport>
      <Box className="hud-editor__stage-foot">
        <EditorStepStrip step={editorStep} onStepChange={setEditorStep} />
        <StageZoomBar zoom={zoom} showGrid={showGrid} onToggleGrid={() => setShowGrid((was) => !was)} />
      </Box>
    </Box>
  );
};

export { StageColumn };
