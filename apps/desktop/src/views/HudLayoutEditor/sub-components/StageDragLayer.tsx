/* @layer renderer-components @kind component */
import { useNudgeKeys, useStageDrag } from '@app/hud-layout-editing/stage-drag';
import { DragGhost } from './DragGhost';
import { StageDropMark } from './StageDropMark';
import { StageSelection } from './StageSelection';
import type { StageDragLayerProps } from './StageDragLayer.type';

const StageDragLayer = (props: StageDragLayerProps) => {
  const { doc, placed, scale, edits } = props;
  const drag = useStageDrag(props);
  useNudgeKeys({ doc, edits });

  return (
    <>
      <StageDropMark drop={drag.drop} scale={scale} />
      <StageSelection
        nodes={placed}
        scale={scale}
        selectedId={edits.selectedId}
        draggingId={drag.sourceId}
        onSelect={edits.select}
        onDragStart={drag.start}
      />
      <DragGhost model={drag.ghost} />
    </>
  );
};

export { StageDragLayer };
