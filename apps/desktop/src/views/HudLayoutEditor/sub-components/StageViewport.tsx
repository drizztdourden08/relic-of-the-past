/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { useStageFrame } from '@app/hud-layout-editing/stage-view';
import { EditorStage } from './EditorStage';
import { StageWidthHandle } from './StageWidthHandle';
import { StageRuler } from './StageRuler';
import type { StageViewportProps } from './StageViewport.type';

const StageViewport = (props: StageViewportProps) => {
  const { zoom, onResize, children, ...stage } = props;
  const { placed, sample, edits } = stage;
  const frame = useStageFrame(sample.view, zoom);
  const own = placed.find((entry) => entry.id === edits.selectedId)?.rect;

  return (
    <Box className="hud-stage-frame" data-zoomed={zoom.level === 'fit' ? undefined : true}>
      <Box className="hud-stage-frame__corner" />
      <StageRuler axis="x" length={sample.view.w} scale={frame.scale} origin={frame.origin.x} mark={own ? { from: own.x, size: own.w } : null} />
      <StageRuler axis="y" length={sample.view.h} scale={frame.scale} origin={frame.origin.y} mark={own ? { from: own.y, size: own.h } : null} />
      <Box ref={frame.paneRef} className="hud-stage-frame__pane" onPointerDown={frame.startPan}>
        <EditorStage {...stage} frame={frame} />
        <StageWidthHandle view={sample.view} frame={frame} onResize={onResize} />
        {children}
      </Box>
    </Box>
  );
};

export { StageViewport };
